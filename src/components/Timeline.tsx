import { useEffect, useState } from 'react';
import api from '../services/api';
import MurmurCard from '../components/MurmurCard';

export default function Timeline() {
  const [murmurs, setMurmurs] = useState([]);
  const [page, setPage] = useState(1);

  const fetchMurmurs = async () => {
    const res = await api.get(`/murmurs?page=${page}&limit=10`);
    setMurmurs(res.data);
  };

  useEffect(() => {
    fetchMurmurs();
  }, [page]);

  const likeMurmur = async (id: number) => {
    await api.post(`/murmurs/${id}/like`);
    fetchMurmurs();
  };

  return (
    <div className="max-w-xl mx-auto mt-8">
      <h1 className="text-2xl font-bold mb-4">Timeline</h1>
      {murmurs.map((m: any) => (
        <MurmurCard
          key={m.id}
          id={m.id}
          user={m.user}
          content={m.content}
          likes={m.likes}
          onLike={likeMurmur}
        />
      ))}
      <div className="flex justify-between mt-4">
        <button
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          disabled={page === 1}
          onClick={() => setPage(p => p - 1)}
        >
          Prev
        </button>
        <button
          className="px-4 py-2 bg-gray-200 rounded"
          onClick={() => setPage(p => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
