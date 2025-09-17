import { useUser } from "@clerk/clerk-react";

export default function Home() {
  const { isSignedIn, user } = useUser();

  if (!isSignedIn) {
    return <p>Please sign in to access the homepage.</p>;
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>🎉 Welcome, {user.firstName || "User"}!</h1>
      <p>You are signed in with Clerk.</p>
    </div>
  );
}
