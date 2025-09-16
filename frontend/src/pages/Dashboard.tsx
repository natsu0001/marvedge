import { useEffect, useState } from "react";
import API from "../services/api";
import { useAuth } from "../hooks/useAuth";

interface UserProfile {
  username: string;
  email: string;
}

export default function Dashboard() {
  const { logout } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get<UserProfile>("/users/profile");
        setProfile(res.data);
      } catch {
        logout();
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [logout]);

  if (loading) return <p>Loading profile...</p>;

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      {profile ? <p>Welcome, {profile.username}</p> : <p>No profile data available.</p>}
    </div>
  );
}
