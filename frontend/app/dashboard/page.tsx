'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const API_BASE = process.env.NEXT_PUBLIC_API_URL!;

interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  createdAt: string;
  isPublished: boolean;
}

export default function DashboardPage() {
  const router = useRouter();

  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPublished, setIsPublished] = useState(true);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem('token')
      : null;

  useEffect(() => {
    if (!token) {
      router.push('/login');
      return;
    }

    fetchMyBlogs();
  }, []);

  const fetchMyBlogs = async () => {
    try {
      const res = await fetch(`${API_BASE}/blogs`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (Array.isArray(data)) {
        setBlogs(data);
      } else {
        setBlogs([]);
      }

    } catch {
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    if (!title.trim() || !content.trim()) return;

    try {
      const res = await fetch(`${API_BASE}/blogs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          content,
          isPublished,
        }),
      });

      if (!res.ok) throw new Error();

      setTitle('');
      setContent('');
      setIsPublished(true);

      fetchMyBlogs();
    } catch {
      alert('Failed to create blog.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await fetch(`${API_BASE}/blogs/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBlogs((prev) => prev.filter((b) => b.id !== id));
    } catch {
      alert('Failed to delete blog.');
    }
  };

  const startEdit = (blog: Blog) => {
    setEditingId(blog.id);
    setEditTitle(blog.title);
    setEditContent(blog.content);
  };

  const handleUpdate = async () => {
    if (!editingId) return;

    try {
      const res = await fetch(`${API_BASE}/blogs/${editingId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: editTitle,
          content: editContent,
        }),
      });

      if (!res.ok) throw new Error();

      setEditingId(null);
      fetchMyBlogs();
    } catch {
      alert('Failed to update blog.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f6f7fb]">
        <p className="text-gray-600 text-lg">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f7fb] px-6 py-12">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl font-bold mb-8 text-black">
          Dashboard
        </h1>

        {/* CREATE BLOG */}

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 mb-10">
          <h2 className="text-xl font-semibold mb-4 text-black">
            Create New Blog
          </h2>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter blog title..."
            className="w-full mb-4 px-4 py-2 border rounded-lg text-black"
          />

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your blog content..."
            rows={5}
            className="w-full mb-4 px-4 py-2 border rounded-lg text-black"
          />

          <button
            onClick={handleCreate}
            className="bg-black text-white px-6 py-2 rounded-lg"
          >
            Create Blog
          </button>
        </div>

        {/* MY BLOGS */}

        <h2 className="text-xl font-semibold mb-6 text-black">
          My Blogs
        </h2>

        {blogs.length === 0 && (
          <p className="text-gray-600">
            You haven’t created any blogs yet.
          </p>
        )}

        <div className="space-y-6">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-200"
            >
              {editingId === blog.id ? (
                <>
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full mb-3 px-4 py-2 border rounded-lg text-black"
                  />

                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    rows={4}
                    className="w-full mb-3 px-4 py-2 border rounded-lg text-black"
                  />

                  <div className="flex gap-3">
                    <button
                      onClick={handleUpdate}
                      className="bg-green-600 text-white px-4 py-1 rounded-lg"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="bg-gray-400 text-white px-4 py-1 rounded-lg"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-lg font-semibold text-black mb-2">
                    {blog.title}
                  </h3>

                  <p className="text-gray-700 mb-4">
                    {blog.content}
                  </p>

                  <div className="flex gap-4">
                    <button
                      onClick={() =>
                        router.push(`/blog/${blog.slug}`)
                      }
                      className="px-4 py-1 bg-blue-500 text-white rounded-lg text-sm"
                    >
                      View
                    </button>

                    <button
                      onClick={() => startEdit(blog)}
                      className="px-4 py-1 bg-yellow-500 text-white rounded-lg text-sm"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(blog.id)
                      }
                      className="px-4 py-1 bg-red-500 text-white rounded-lg text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}