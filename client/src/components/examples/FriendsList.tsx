import FriendsList from "../FriendsList";

export default function FriendsListExample() {
  const friends = [
    { id: 1, name: "Mike Johnson", streak: 21, level: 12 },
    { id: 2, name: "Chris Evans", streak: 14, level: 10 },
    { id: 3, name: "Brad Cooper", streak: 7, level: 6 },
  ];

  return <FriendsList friends={friends} />;
}
