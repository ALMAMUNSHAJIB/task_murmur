interface MurmurCardProps {
  id: number;
  user: { id: number; display_name: string; username: string };
  content: string;
  likes: number;
  onLike?: (id: number) => void;
  onDelete?: (id: number) => void;
}

export default function MurmurCard({ id, user, content, likes, onLike, onDelete }: MurmurCardProps) {
  return (
    <div className="border rounded p-4 shadow-sm bg-white mb-4">
      <div className="flex justify-between items-center mb-2">
        <div>
          <span className="font-bold">{user.display_name}</span> 
          <span className="text-gray-500 ml-2">@{user.username}</span>
        </div>
        {onDelete && (
          <button className="text-red-500" onClick={() => onDelete(id)}>Delete</button>
        )}
      </div>
      <p className="mb-2">{content}</p>
      <div className="flex items-center space-x-4">
        {onLike && (
          <button className="text-blue-500" onClick={() => onLike(id)}>
            ❤️ Like ({likes})
          </button>
        )}
      </div>
    </div>
  );
}
