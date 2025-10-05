import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface SocialPostProps {
  id: string;
  author: {
    name: string;
    avatar?: string;
  };
  image?: string;
  caption: string;
  timestamp: Date;
  initialLikes: number;
  initialLiked?: boolean;
}

export default function SocialPost({
  id,
  author,
  image,
  caption,
  timestamp,
  initialLikes,
  initialLiked = false,
}: SocialPostProps) {
  const [liked, setLiked] = useState(initialLiked);
  const [likes, setLikes] = useState(initialLikes);

  const likeMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", `/api/posts/${id}/like`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
    },
  });

  const handleLike = () => {
    if (liked) {
      setLikes(likes - 1);
      setLiked(false);
    } else {
      setLikes(likes + 1);
      setLiked(true);
    }
    likeMutation.mutate();
  };

  return (
    <Card className="overflow-hidden" data-testid={`post-${id}`}>
      <div className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={author.avatar} />
            <AvatarFallback className="bg-muted text-muted-foreground">
              {author.name.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-foreground">{author.name}</p>
            <p className="text-xs text-muted-foreground">
              {formatDistanceToNow(timestamp, { addSuffix: true })}
            </p>
          </div>
        </div>

        <p className="text-foreground mb-3">{caption}</p>
      </div>

      {image && (
        <div className="relative aspect-square bg-muted">
          <img
            src={image}
            alt={caption}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="p-4 border-t flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLike}
          className={liked ? "text-primary" : ""}
          data-testid={`button-like-${id}`}
        >
          <Heart className={`h-5 w-5 mr-2 ${liked ? "fill-primary" : ""}`} />
          {likes}
        </Button>
        <Button variant="ghost" size="sm" data-testid={`button-comment-${id}`}>
          <MessageCircle className="h-5 w-5 mr-2" />
          Comment
        </Button>
      </div>
    </Card>
  );
}
