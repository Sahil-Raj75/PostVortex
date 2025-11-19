import { useAuth } from "../App";

export default function Profile() {
  const { user } = useAuth();
  return (
    <div style={{ padding: "20px" }}>
      <h2>Profile</h2>
      <p><b>Username:</b> {user.username}</p>
      <p><b>Email:</b> {user.email}</p>
    </div>
  );
}
