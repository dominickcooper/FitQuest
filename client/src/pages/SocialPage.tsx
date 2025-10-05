import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import SocialPost from "@/components/SocialPost";
import { ImagePlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SocialPage() {
  const [caption, setCaption] = useState("");
  const { toast } = useToast();

  //todo: remove mock functionality
  const posts = [
    {
      id: 1,
      author: { name: "Mike Johnson" },
      caption: "Hit a new PR on deadlifts today! 405lbs x 5 reps 💪",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      initialLikes: 24,
    },
    {
      id: 2,
      author: { name: "Chris Evans" },
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
      caption: "Meal prep Sunday! Chicken, rice, and veggies for the whole week",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      initialLikes: 42,
      initialLiked: true,
    },
    {
      id: 3,
      author: { name: "Brad Cooper" },
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
      caption: "Morning workout complete. Leg day never gets easier, you just get stronger 🦵",
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
      initialLikes: 31,
    },
    {
      id: 4,
      author: { name: "Ryan Stone" },
      caption: "Down 10kg from my starting weight! Consistency is key bros 🔥",
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
      initialLikes: 56,
    },
  ];

  const handlePost = () => {
    console.log("Creating post:", caption);
    toast({
      title: "Post Created! 🎉",
      description: "+25 points earned for sharing progress",
    });
    setCaption("");
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 space-y-6">
      <h1 className="text-3xl font-bold text-foreground font-[Outfit]">Community Feed</h1>

      <Card className="p-4 space-y-3">
        <Textarea
          placeholder="Share your progress, meal, or workout..."
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="min-h-[100px]"
          data-testid="input-post-caption"
        />
        <div className="flex gap-2">
          <Button variant="outline" size="sm" data-testid="button-add-image">
            <ImagePlus className="h-4 w-4 mr-2" />
            Add Photo
          </Button>
          <Button
            onClick={handlePost}
            disabled={!caption}
            data-testid="button-create-post"
          >
            Post
          </Button>
        </div>
      </Card>

      <div className="space-y-4">
        {posts.map((post) => (
          <SocialPost key={post.id} {...post} />
        ))}
      </div>
    </div>
  );
}
