import PostCard from "./PostCard";

function PostList({ posts, onDelete, onEdit }) {
  if (posts.length === 0) {
    return (
      <p className="text-center text-gray-400 mt-4">
        No posts yet. Start writing ✨
      </p>
    );
  }

  return (
    <div className="grid gap-4">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

export default PostList;