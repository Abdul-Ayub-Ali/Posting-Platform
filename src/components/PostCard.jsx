function PostCard({ post, onDelete, onEdit }) {
  return (
    <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-4 rounded-xl shadow-lg hover:scale-[1.02] transition-all duration-200">
      
      <h2 className="text-lg font-semibold mb-1">{post.title}</h2>
      <p className="text-gray-300 text-sm">{post.content}</p>

      <div className="flex gap-2 mt-4">
        
        <button
          onClick={() => onEdit(post)}
          className="bg-yellow-400 text-black hover:bg-yellow-500 active:scale-95 px-3 py-1 rounded-md text-sm transition"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(post.id)}
          className="bg-red-500 hover:bg-red-600 active:scale-95 text-white px-3 py-1 rounded-md text-sm transition"
        >
          Delete
        </button>

      </div>
    </div>
  );
}

export default PostCard;