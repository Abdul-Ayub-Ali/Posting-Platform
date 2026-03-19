import { useState, useEffect } from "react";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

function App() {
  const [posts, setPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("posts");
    if (stored) setPosts(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  const handleSubmit = (post) => {
    if (editingPost) {
      setPosts(posts.map(p => (p.id === post.id ? post : p)));
      setEditingPost(null);
    } else {
      setPosts([...posts, post]);
    }
  };

  const handleDelete = (id) => {
    if (!confirm("Delete this post?")) return;
    setPosts(posts.filter(p => p.id !== id));
  };

  const handleEdit = (post) => {
    setEditingPost(post);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4 py-10 text-white">
      <div className="max-w-2xl mx-auto">
        
        <h1 className="text-4xl font-bold text-center mb-8 tracking-tight">
          ✨ Posting Platform
        </h1>

        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-2xl">
          <PostForm onSubmit={handleSubmit} editingPost={editingPost} />
          <PostList posts={posts} onDelete={handleDelete} onEdit={handleEdit} />
        </div>

      </div>
    </div>
  );
}

export default App;