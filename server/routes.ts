import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWeightEntrySchema, insertFitnessMetricsSchema, insertSocialPostSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Weight tracking routes
  app.post("/api/weight", async (req, res) => {
    try {
      const userId = "demo-user"; // TODO: Replace with actual user from session
      const data = insertWeightEntrySchema.parse(req.body);
      const entry = await storage.createWeightEntry(userId, data);
      
      // Award points for logging weight
      const user = await storage.getUser(userId);
      if (user) {
        const newPoints = user.points + 50;
        await storage.updateUserPoints(userId, newPoints);
        
        // Check if this is first weight entry - unlock badge
        const entries = await storage.getWeightEntries(userId);
        if (entries.length === 1) {
          const badges = await storage.getAllBadges();
          const firstStepsBadge = badges.find(b => b.name === "First Steps");
          if (firstStepsBadge) {
            await storage.unlockBadge(userId, firstStepsBadge.id);
          }
        }
      }
      
      res.json({ entry, pointsEarned: 50 });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/weight", async (req, res) => {
    try {
      const userId = "demo-user";
      const entries = await storage.getWeightEntries(userId);
      res.json(entries);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Fitness metrics routes
  app.post("/api/fitness", async (req, res) => {
    try {
      const userId = "demo-user";
      const data = insertFitnessMetricsSchema.parse(req.body);
      const metrics = await storage.createFitnessMetrics(userId, data);
      
      // Award points
      const user = await storage.getUser(userId);
      if (user) {
        const newPoints = user.points + 25;
        await storage.updateUserPoints(userId, newPoints);
        
        // Check for 10k steps badge
        if (data.steps && data.steps >= 10000) {
          const badges = await storage.getAllBadges();
          const activeBadge = badges.find(b => b.name === "Active");
          if (activeBadge) {
            const userBadges = await storage.getUserBadges(userId);
            const alreadyUnlocked = userBadges.some(ub => ub.badgeId === activeBadge.id);
            if (!alreadyUnlocked) {
              await storage.unlockBadge(userId, activeBadge.id);
              await storage.updateUserPoints(userId, newPoints + activeBadge.points);
            }
          }
        }
      }
      
      res.json({ metrics, pointsEarned: 25 });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // User stats
  app.get("/api/user/stats", async (req, res) => {
    try {
      const userId = "demo-user";
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const weightEntries = await storage.getWeightEntries(userId);
      const latestWeight = weightEntries[0];
      const oldestWeight = weightEntries[weightEntries.length - 1];
      const weightLost = oldestWeight && latestWeight ? oldestWeight.weight - latestWeight.weight : 0;

      res.json({
        ...user,
        weightLost,
        totalEntries: weightEntries.length,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/user/goal", async (req, res) => {
    try {
      const userId = "demo-user";
      const { goalWeight, unit } = req.body;
      await storage.updateUserGoal(userId, parseFloat(goalWeight), unit);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Badges
  app.get("/api/badges", async (req, res) => {
    try {
      const userId = "demo-user";
      const allBadges = await storage.getAllBadges();
      const userBadges = await storage.getUserBadges(userId);
      
      const badgesWithProgress = allBadges.map(badge => {
        const unlocked = userBadges.find(ub => ub.badgeId === badge.id);
        return {
          ...badge,
          unlocked: !!unlocked,
          unlockedAt: unlocked?.unlockedAt,
        };
      });
      
      res.json(badgesWithProgress);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Leaderboard
  app.get("/api/leaderboard", async (req, res) => {
    try {
      const userId = "demo-user";
      const users = await storage.getLeaderboard(10);
      
      const leaderboard = await Promise.all(users.map(async (user, index) => {
        const entries = await storage.getWeightEntries(user.id);
        const oldestWeight = entries[entries.length - 1];
        const latestWeight = entries[0];
        const weightLost = oldestWeight && latestWeight ? oldestWeight.weight - latestWeight.weight : 0;
        
        return {
          rank: index + 1,
          name: user.username,
          points: user.points,
          weightLost,
          isCurrentUser: user.id === userId,
        };
      }));
      
      res.json(leaderboard);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Friends
  app.get("/api/friends", async (req, res) => {
    try {
      const userId = "demo-user";
      const friends = await storage.getFriends(userId);
      
      const friendsWithStats = await Promise.all(friends.map(async (friend) => ({
        id: friend.id,
        name: friend.username,
        streak: friend.currentStreak,
        level: friend.level,
      })));
      
      res.json(friendsWithStats);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/friends/:friendId", async (req, res) => {
    try {
      const userId = "demo-user";
      const { friendId } = req.params;
      const friendship = await storage.addFriend(userId, friendId);
      res.json(friendship);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Social posts
  app.post("/api/posts", async (req, res) => {
    try {
      const userId = "demo-user";
      const data = insertSocialPostSchema.parse(req.body);
      const post = await storage.createSocialPost(userId, data);
      
      // Award points for posting
      const user = await storage.getUser(userId);
      if (user) {
        const newPoints = user.points + 25;
        await storage.updateUserPoints(userId, newPoints);
      }
      
      res.json({ post, pointsEarned: 25 });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/posts", async (req, res) => {
    try {
      const userId = "demo-user";
      const posts = await storage.getSocialPosts(userId);
      res.json(posts);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/posts/:postId/like", async (req, res) => {
    try {
      const userId = "demo-user";
      const { postId } = req.params;
      await storage.togglePostLike(userId, postId);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
