import { useState, useEffect } from "react";

function PostForm({ onSubmit, editingPost }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title);
      setContent(editingPost.content);
    }
  }, [editingPost]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Both fields are required");
      return;
    }

    const post = {
      id: editingPost ? editingPost.id : crypto.randomUUID(),
      title,
      content,
    };

    onSubmit(post);
    setTitle("");
    setContent("");
  };

  return (
    <form className="mb-6" onSubmit={handleSubmit}>
      
      <input
        type="text"
        placeholder="Write a title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-3 mb-3 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-blue-500 transition"
      />

      <textarea
        placeholder="Share your thoughts..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full p-3 mb-3 h-28 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none resize-none focus:ring-2 focus:ring-blue-500 transition"
      />

      <button className="bg-blue-500 hover:bg-blue-600 active:scale-95 transition-all px-5 py-2 rounded-lg font-medium shadow-md">
        {editingPost ? "Update Post" : "Create Post"}
      </button>
    </form>
  );
}

export default PostForm;