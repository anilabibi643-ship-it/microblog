"use client";

import { useState } from "react";

type Post = {
  id: string;
  content: string;
  tags: string[];
  likes: number;
  comments: string[];
};

const availableTags = ["Life", "Tech", "Motivation", "Random"];

export default function Page() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [filterTag, setFilterTag] = useState<string | null>(null);
  const [commentText, setCommentText] = useState("");

  const addPost = () => {
    if (!content.trim()) return;
    const newPost: Post = {
      id: Date.now().toString(),
      content,
      tags: tags.length ? tags : ["Random"],
      likes: 0,
      comments: [],
    };
    setPosts([newPost, ...posts]);
    setContent("");
    setTags([]);
  };

  const toggleTag = (tag: string) => {
    setTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const likePost = (id: string) => {
    setPosts(posts.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p));
  };

  const addComment = (id: string) => {
    if (!commentText.trim()) return;
    setPosts(posts.map(p => p.id === id ? { ...p, comments: [...p.comments, commentText] } : p));
    setCommentText("");
  };

  const filteredPosts = filterTag ? posts.filter(p => p.tags.includes(filterTag)) : posts;

  return (
    <main className="p-6 max-w-3xl mx-auto bg-gray-50 min-h-screen">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold text-purple-700 mb-2">Thought Journal / Microblog</h1>
        <p className="text-gray-700">Share your thoughts, filter by tags, like and comment!</p>
      </header>

      {/* Add Post */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">Add a Thought</h2>
        <textarea
          placeholder="Write your thought..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-2 border rounded mb-3"
        />
        <div className="flex gap-2 flex-wrap mb-3">
          {availableTags.map(tag => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`px-3 py-1 rounded-full border ${
                tags.includes(tag) ? "bg-purple-600 text-white" : "bg-gray-200 text-gray-700"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
        <button
          onClick={addPost}
          className="w-full py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition"
        >
          Post
        </button>
      </section>

      {/* Filter by Tag */}
      <section className="flex gap-2 mb-6 flex-wrap">
        <span className="font-medium">Filter by Tag:</span>
        <button
          onClick={() => setFilterTag(null)}
          className={`px-3 py-1 rounded-full border ${filterTag === null ? "bg-purple-600 text-white" : "bg-gray-200 text-gray-700"}`}
        >
          All
        </button>
        {availableTags.map(tag => (
          <button
            key={tag}
            onClick={() => setFilterTag(tag)}
            className={`px-3 py-1 rounded-full border ${filterTag === tag ? "bg-purple-600 text-white" : "bg-gray-200 text-gray-700"}`}
          >
            {tag}
          </button>
        ))}
      </section>

      {/* Posts */}
      <section className="space-y-4">
        {filteredPosts.length === 0 && <p className="text-gray-500 text-center">No thoughts yet.</p>}
        {filteredPosts.map(post => (
          <div key={post.id} className="bg-white p-4 rounded-xl shadow">
            <p className="text-gray-800 mb-2">{post.content}</p>
            <div className="flex gap-2 flex-wrap mb-2">
              {post.tags.map(tag => (
                <span key={tag} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3 mb-2">
              <button onClick={() => likePost(post.id)} className="flex items-center gap-1 text-purple-600 hover:text-purple-800">
                ❤️ {post.likes}
              </button>
            </div>
            <div className="space-y-2">
              {post.comments.map((cmt, idx) => (
                <p key={idx} className="text-gray-600 text-sm">💬 {cmt}</p>
              ))}
              <div className="flex gap-2 mt-2">
                <input
                  type="text"
                  placeholder="Add comment..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="flex-1 p-2 border rounded"
                />
                <button
                  onClick={() => addComment(post.id)}
                  className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400 transition"
                >
                  Comment
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
