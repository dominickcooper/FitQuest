import SocialPost from "../SocialPost";

export default function SocialPostExample() {
  return (
    <div className="space-y-4 max-w-lg">
      <SocialPost
        id="1"
        author={{ name: "Mike Johnson" }}
        caption="Hit a new PR on deadlifts today! 405lbs x 5 reps 💪"
        timestamp={new Date(Date.now() - 2 * 60 * 60 * 1000)}
        initialLikes={24}
      />
      <SocialPost
        id="2"
        author={{ name: "Chris Evans" }}
        image="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80"
        caption="Meal prep Sunday! Chicken, rice, and veggies for the whole week 🍗"
        timestamp={new Date(Date.now() - 5 * 60 * 60 * 1000)}
        initialLikes={42}
        initialLiked={true}
      />
    </div>
  );
}
