import {
  type User,
  type InsertUser,
  type WeightEntry,
  type InsertWeightEntry,
  type FitnessMetrics,
  type InsertFitnessMetrics,
  type Badge,
  type UserBadge,
  type Friendship,
  type SocialPost,
  type InsertSocialPost,
  type PostLike,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserPoints(userId: string, points: number): Promise<void>;
  updateUserLevel(userId: string, level: number): Promise<void>;
  updateUserStreak(userId: string, currentStreak: number, longestStreak: number): Promise<void>;
  updateUserGoal(userId: string, goalWeight: number, unit: string): Promise<void>;
  
  createWeightEntry(userId: string, entry: InsertWeightEntry): Promise<WeightEntry>;
  getWeightEntries(userId: string): Promise<WeightEntry[]>;
  getLatestWeightEntry(userId: string): Promise<WeightEntry | undefined>;
  
  createFitnessMetrics(userId: string, metrics: InsertFitnessMetrics): Promise<FitnessMetrics>;
  getFitnessMetrics(userId: string): Promise<FitnessMetrics[]>;
  
  getAllBadges(): Promise<Badge[]>;
  getUserBadges(userId: string): Promise<UserBadge[]>;
  unlockBadge(userId: string, badgeId: string): Promise<UserBadge>;
  
  getFriends(userId: string): Promise<User[]>;
  addFriend(userId: string, friendId: string): Promise<Friendship>;
  
  getLeaderboard(limit?: number): Promise<User[]>;
  
  createSocialPost(userId: string, post: InsertSocialPost): Promise<SocialPost>;
  getSocialPosts(userId?: string): Promise<Array<SocialPost & { author: User; likeCount: number; isLiked: boolean }>>;
  togglePostLike(userId: string, postId: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private weightEntries: Map<string, WeightEntry>;
  private fitnessMetrics: Map<string, FitnessMetrics>;
  private badges: Map<string, Badge>;
  private userBadges: Map<string, UserBadge>;
  private friendships: Map<string, Friendship>;
  private socialPosts: Map<string, SocialPost>;
  private postLikes: Map<string, PostLike>;

  constructor() {
    this.users = new Map();
    this.weightEntries = new Map();
    this.fitnessMetrics = new Map();
    this.badges = new Map();
    this.userBadges = new Map();
    this.friendships = new Map();
    this.socialPosts = new Map();
    this.postLikes = new Map();
    
    this.seedBadges();
    this.seedDemoData();
  }

  private seedBadges() {
    const defaultBadges: Badge[] = [
      { id: randomUUID(), name: "First Steps", description: "Log your first weight", icon: "Award", points: 50 },
      { id: randomUUID(), name: "Consistent", description: "3-day streak", icon: "Target", points: 100 },
      { id: randomUUID(), name: "Week Warrior", description: "7-day streak", icon: "Flame", points: 200 },
      { id: randomUUID(), name: "Active", description: "10k steps in a day", icon: "Zap", points: 150 },
      { id: randomUUID(), name: "Goal Getter", description: "Reach weight goal", icon: "Trophy", points: 500 },
      { id: randomUUID(), name: "Point Master", description: "Earn 5000 points", icon: "Star", points: 300 },
      { id: randomUUID(), name: "Climber", description: "Reach level 10", icon: "Mountain", points: 400 },
      { id: randomUUID(), name: "Speed Demon", description: "Lose 5kg in a month", icon: "Rocket", points: 600 },
      { id: randomUUID(), name: "Champion", description: "30-day streak", icon: "Crown", points: 1000 },
      { id: randomUUID(), name: "Health Hero", description: "Track 100 entries", icon: "Heart", points: 350 },
    ];
    defaultBadges.forEach(badge => this.badges.set(badge.id, badge));
  }

  private seedDemoData() {
    // Create demo user
    const demoUser: User = {
      id: "demo-user",
      username: "John Doe",
      password: "demo",
      points: 2450,
      level: 8,
      currentStreak: 14,
      longestStreak: 21,
      goalWeight: 75,
      weightUnit: "kg",
    };
    this.users.set(demoUser.id, demoUser);

    // Create other users for leaderboard/friends
    const otherUsers = [
      { id: randomUUID(), username: "Mike Johnson", points: 5420, level: 12, currentStreak: 21, longestStreak: 28 },
      { id: randomUUID(), username: "Chris Evans", points: 4890, level: 10, currentStreak: 14, longestStreak: 20 },
      { id: randomUUID(), username: "Brad Cooper", points: 2100, level: 6, currentStreak: 7, longestStreak: 10 },
      { id: randomUUID(), username: "Ryan Stone", points: 1850, level: 5, currentStreak: 3, longestStreak: 7 },
    ];
    
    otherUsers.forEach(userData => {
      const user: User = {
        ...userData,
        password: "demo",
        longestStreak: userData.longestStreak,
        goalWeight: null,
        weightUnit: "kg",
      };
      this.users.set(user.id, user);
    });

    // Add friendships
    otherUsers.slice(0, 3).forEach(friend => {
      const id = randomUUID();
      this.friendships.set(id, {
        id,
        userId: demoUser.id,
        friendId: friend.id,
        createdAt: new Date(),
      });
    });

    // Add weight entries for demo user
    const weightData = [
      { date: new Date(2025, 0, 1), weight: 85 },
      { date: new Date(2025, 0, 8), weight: 84 },
      { date: new Date(2025, 0, 15), weight: 83.5 },
      { date: new Date(2025, 0, 22), weight: 82.8 },
      { date: new Date(2025, 0, 29), weight: 82 },
      { date: new Date(2025, 1, 5), weight: 81.5 },
      { date: new Date(2025, 1, 12), weight: 81 },
    ];

    weightData.forEach(data => {
      const id = randomUUID();
      this.weightEntries.set(id, {
        id,
        userId: demoUser.id,
        ...data,
        bodyFat: null,
      });
    });

    // Unlock some badges
    const badgeArray = Array.from(this.badges.values());
    const firstSteps = badgeArray.find(b => b.name === "First Steps");
    const consistent = badgeArray.find(b => b.name === "Consistent");
    
    if (firstSteps) {
      this.userBadges.set(randomUUID(), {
        id: randomUUID(),
        userId: demoUser.id,
        badgeId: firstSteps.id,
        unlockedAt: new Date(2025, 0, 1),
      });
    }
    
    if (consistent) {
      this.userBadges.set(randomUUID(), {
        id: randomUUID(),
        userId: demoUser.id,
        badgeId: consistent.id,
        unlockedAt: new Date(2025, 0, 4),
      });
    }

    // Add some social posts
    const posts = [
      {
        userId: otherUsers[0].id,
        caption: "Hit a new PR on deadlifts today! 405lbs x 5 reps 💪",
        imageUrl: null,
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      },
      {
        userId: otherUsers[1].id,
        caption: "Meal prep Sunday! Chicken, rice, and veggies for the whole week",
        imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
      },
      {
        userId: otherUsers[2].id,
        caption: "Morning workout complete. Leg day never gets easier, you just get stronger 🦵",
        imageUrl: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
        createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
      },
      {
        userId: otherUsers[3].id,
        caption: "Down 10kg from my starting weight! Consistency is key bros 🔥",
        imageUrl: null,
        createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
      },
    ];

    posts.forEach(post => {
      const id = randomUUID();
      this.socialPosts.set(id, { id, ...post });
      
      // Add some likes
      const likeCount = Math.floor(Math.random() * 50) + 10;
      for (let i = 0; i < likeCount; i++) {
        const likeId = randomUUID();
        const likerId = i === 0 ? demoUser.id : otherUsers[i % otherUsers.length].id;
        this.postLikes.set(likeId, {
          id: likeId,
          postId: id,
          userId: likerId,
          createdAt: new Date(post.createdAt.getTime() + i * 60000),
        });
      }
    });

    // Add weight entries for other users
    otherUsers.forEach(user => {
      const startWeight = 90 + Math.random() * 10;
      const weightLost = (user.points / 100) * 0.5; // Rough estimate
      
      for (let i = 0; i < 5; i++) {
        const id = randomUUID();
        this.weightEntries.set(id, {
          id,
          userId: user.id,
          weight: startWeight - (weightLost * i / 5),
          bodyFat: null,
          date: new Date(Date.now() - (5 - i) * 7 * 24 * 60 * 60 * 1000),
        });
      }
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      points: 0,
      level: 1,
      currentStreak: 0,
      longestStreak: 0,
      goalWeight: null,
      weightUnit: "kg",
    };
    this.users.set(id, user);
    return user;
  }

  async updateUserPoints(userId: string, points: number): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      user.points = points;
      this.users.set(userId, user);
    }
  }

  async updateUserLevel(userId: string, level: number): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      user.level = level;
      this.users.set(userId, user);
    }
  }

  async updateUserStreak(userId: string, currentStreak: number, longestStreak: number): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      user.currentStreak = currentStreak;
      user.longestStreak = longestStreak;
      this.users.set(userId, user);
    }
  }

  async updateUserGoal(userId: string, goalWeight: number, unit: string): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      user.goalWeight = goalWeight;
      user.weightUnit = unit;
      this.users.set(userId, user);
    }
  }

  async createWeightEntry(userId: string, entry: InsertWeightEntry): Promise<WeightEntry> {
    const id = randomUUID();
    const weightEntry: WeightEntry = {
      id,
      userId,
      weight: entry.weight,
      bodyFat: entry.bodyFat ?? null,
      date: new Date(),
    };
    this.weightEntries.set(id, weightEntry);
    return weightEntry;
  }

  async getWeightEntries(userId: string): Promise<WeightEntry[]> {
    return Array.from(this.weightEntries.values())
      .filter(entry => entry.userId === userId)
      .sort((a, b) => b.date.getTime() - a.date.getTime());
  }

  async getLatestWeightEntry(userId: string): Promise<WeightEntry | undefined> {
    const entries = await this.getWeightEntries(userId);
    return entries[0];
  }

  async createFitnessMetrics(userId: string, metrics: InsertFitnessMetrics): Promise<FitnessMetrics> {
    const id = randomUUID();
    const fitnessMetric: FitnessMetrics = {
      id,
      userId,
      steps: metrics.steps ?? null,
      caloriesBurned: metrics.caloriesBurned ?? null,
      activeMinutes: metrics.activeMinutes ?? null,
      date: new Date(),
    };
    this.fitnessMetrics.set(id, fitnessMetric);
    return fitnessMetric;
  }

  async getFitnessMetrics(userId: string): Promise<FitnessMetrics[]> {
    return Array.from(this.fitnessMetrics.values())
      .filter(metric => metric.userId === userId)
      .sort((a, b) => b.date.getTime() - a.date.getTime());
  }

  async getAllBadges(): Promise<Badge[]> {
    return Array.from(this.badges.values());
  }

  async getUserBadges(userId: string): Promise<UserBadge[]> {
    return Array.from(this.userBadges.values())
      .filter(ub => ub.userId === userId)
      .sort((a, b) => b.unlockedAt.getTime() - a.unlockedAt.getTime());
  }

  async unlockBadge(userId: string, badgeId: string): Promise<UserBadge> {
    const id = randomUUID();
    const userBadge: UserBadge = {
      id,
      userId,
      badgeId,
      unlockedAt: new Date(),
    };
    this.userBadges.set(id, userBadge);
    return userBadge;
  }

  async getFriends(userId: string): Promise<User[]> {
    const friendships = Array.from(this.friendships.values())
      .filter(f => f.userId === userId || f.friendId === userId);
    
    const friendIds = friendships.map(f => 
      f.userId === userId ? f.friendId : f.userId
    );
    
    return Array.from(this.users.values())
      .filter(u => friendIds.includes(u.id));
  }

  async addFriend(userId: string, friendId: string): Promise<Friendship> {
    const id = randomUUID();
    const friendship: Friendship = {
      id,
      userId,
      friendId,
      createdAt: new Date(),
    };
    this.friendships.set(id, friendship);
    return friendship;
  }

  async getLeaderboard(limit: number = 10): Promise<User[]> {
    return Array.from(this.users.values())
      .sort((a, b) => b.points - a.points)
      .slice(0, limit);
  }

  async createSocialPost(userId: string, post: InsertSocialPost): Promise<SocialPost> {
    const id = randomUUID();
    const socialPost: SocialPost = {
      id,
      userId,
      caption: post.caption,
      imageUrl: post.imageUrl ?? null,
      createdAt: new Date(),
    };
    this.socialPosts.set(id, socialPost);
    return socialPost;
  }

  async getSocialPosts(userId?: string): Promise<Array<SocialPost & { author: User; likeCount: number; isLiked: boolean }>> {
    const posts = Array.from(this.socialPosts.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    
    return posts.map(post => {
      const author = this.users.get(post.userId)!;
      const likes = Array.from(this.postLikes.values())
        .filter(like => like.postId === post.id);
      const isLiked = userId ? likes.some(like => like.userId === userId) : false;
      
      return {
        ...post,
        author,
        likeCount: likes.length,
        isLiked,
      };
    });
  }

  async togglePostLike(userId: string, postId: string): Promise<void> {
    const existingLike = Array.from(this.postLikes.values())
      .find(like => like.postId === postId && like.userId === userId);
    
    if (existingLike) {
      this.postLikes.delete(existingLike.id);
    } else {
      const id = randomUUID();
      const like: PostLike = {
        id,
        postId,
        userId,
        createdAt: new Date(),
      };
      this.postLikes.set(id, like);
    }
  }
}

export const storage = new MemStorage();
