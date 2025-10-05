import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserPlus, Users } from "lucide-react";

interface Friend {
  id: number;
  name: string;
  avatar?: string;
  streak: number;
  level: number;
}

interface FriendsListProps {
  friends: Friend[];
}

export default function FriendsList({ friends }: FriendsListProps) {
  return (
    <Card className="p-6" data-testid="card-friends">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground font-[Outfit]">
            Friends
          </h3>
        </div>
        <Button size="sm" variant="outline" data-testid="button-add-friend">
          <UserPlus className="h-4 w-4 mr-2" />
          Add
        </Button>
      </div>

      <div className="space-y-3">
        {friends.map((friend) => (
          <div
            key={friend.id}
            className="flex items-center gap-3 p-3 rounded-lg hover-elevate"
            data-testid={`friend-${friend.id}`}
          >
            <Avatar className="h-10 w-10">
              <AvatarImage src={friend.avatar} />
              <AvatarFallback className="bg-muted text-muted-foreground">
                {friend.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground truncate">
                {friend.name}
              </p>
              <p className="text-sm text-muted-foreground">
                Level {friend.level} • {friend.streak} day streak
              </p>
            </div>

            <Button size="sm" variant="ghost" data-testid={`button-view-${friend.id}`}>
              View
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}
