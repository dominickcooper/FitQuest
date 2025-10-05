import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import SocialPost from "@/components/SocialPost";
import { ImagePlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface Post {
  id: string;
  caption: string;
  imageUrl?: string;
  createdAt: Date;
  author: {
    username: string;
  };
  likeCount: number;
  isLiked: boolean;
}

export default function SocialPage() {
  const [caption, setCaption] = useState("");
  const { toast } = useToast();

  const { data: posts = [], isLoading } = useQuery<Post[]>({
    queryKey: ["/api/posts"],
  });

  const createPostMutation = useMutation({
    mutationFn: async (data: { caption: string }) => {
      const res = await apiRequest("POST", "/api/posts", data);
      return await res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/user/stats"] });
      toast({
        title: "Post Created! 🎉",
        description: `+${data.pointsEarned} points earned for sharing progress`,
      });
      setCaption("");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handlePost = () => {
    if (!caption.trim()) return;
    createPostMutation.mutate({ caption });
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
            disabled={!caption || createPostMutation.isPending}
            data-testid="button-create-post"
          >
            {createPostMutation.isPending ? "Posting..." : "Post"}
          </Button>
        </div>
      </Card>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-64" />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <SocialPost 
              key={post.id} 
              id={post.id}
              author={{ name: post.author.username }}
              caption={post.caption}
              image={post.imageUrl}
              timestamp={new Date(post.createdAt)}
              initialLikes={post.likeCount}
              initialLiked={post.isLiked}
            />
          ))}
        </div>
      )}
    </div>
  );
}
