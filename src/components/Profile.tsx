import { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import api from '../services/api';
import MurmurCard from '../components/MurmurCard';

export default function Profile() {
  const { userId } = useContext(AuthContext);
  const [profile, setProfile] = useState<any>(null);
  const [murmurs, setMurmurs] = useState([]);

  const fetchProfile = async () => {
    const res = await api.get(`/users/${userId}`);
    setProfile(res.data);
  };

  const fetchMurmurs = async () => {
    const res = await api.get(`/users/${userId}/murmurs?page=1&limit=10`);
    setMurmurs(res.data);
  };

  useEffect(() => {
    if (userId) {
      fetchProfile();
      fetchMurmurs();
    }
  }, [userId]);

  const deleteMurmur = async (id: number) => {
    await api.delete(`/me/murmurs/${id}`);
    fetchMurmurs();
  };

  const likeMurmur = async (id: number) => {
    await api.post(`/murmurs/${id}/like`);
    fetchMurmurs();
  };

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="max-w-xl mx-auto mt-8">
      <div className="border rounded p-4 shadow-sm bg-white mb-4">
        <h1 className="text-2xl font-bold">{profile.display_name}</h1>
        <p className="text-gray-600">{profile.bio}</p>
        <p className="mt-2 text-gray-500">
          Followers: {profile.follower_count} | Following: {profile.following_count} | Murmurs: {profile.murmur_count}
        </p>
      </div>

      <h2 className="text-xl font-bold mb-2">Your Murmurs</h2>
      {murmurs.map((m: any) => (
        <MurmurCard
          key={m.id}
          id={m.id}
          user={m.user}
          content={m.content}
          likes={m.likes}
          onLike={likeMurmur}
          onDelete={deleteMurmur}
        />
      ))}
    </div>
  );
}
