'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

const API_BASE = process.env.NEXT_PUBLIC_API_URL!;

interface Comment {
  id: string;
  content: string;
  createdAt: string;
  user: {
    email: string;
  };
}

interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  createdAt: string;
  user: {
    email: string;
  };
  _count: {
    likes: number;
    comments: number;
  };
}

export default function BlogDetailPage() {
  const params = useParams();
  const router = useRouter();

  const slug = Array.isArray(params.slug)
    ? params.slug[0]
    : params.slug;

  const [blog, setBlog] = useState<Blog | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [isOwner, setIsOwner] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState('');

  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem('token')
      : null;

  useEffect(() => {
    if (!slug) return;

    const fetchBlog = async () => {
      try {
        const res = await fetch(
          `${API_BASE}/public/blogs/${slug}`
        );

        if (!res.ok) {
          setBlog(null);
          return;
        }

        const data = await res.json();
        setBlog(data);
        setLikes(data._count?.likes ?? 0);
        setEditContent(data.content);

        const userEmail =
          typeof window !== 'undefined'
            ? localStorage.getItem('email')
            : null;

        if (userEmail && userEmail === data.user.email) {
          setIsOwner(true);
        }

        const commentRes = await fetch(
          `${API_BASE}/blogs/${data.id}/comments`
        );

        if (commentRes.ok) {
          const commentData = await commentRes.json();
          setComments(commentData ?? []);
        }
      } catch {
        setBlog(null);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  const handleLike = async () => {
    if (!blog || !token) return;

    const prevLikes = likes;
    const prevLiked = liked;

    setLiked(!liked);
    setLikes((prev) => (liked ? prev - 1 : prev + 1));

    try {
      await fetch(
        `${API_BASE}/blogs/${blog.id}/like`,
        {
          method: liked ? 'DELETE' : 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch {
      setLiked(prevLiked);
      setLikes(prevLikes);
    }
  };

  const handleDelete = async () => {
    if (!blog || !token) return;

    const confirmDelete = confirm(
      'Are you sure you want to delete this blog?'
    );

    if (!confirmDelete) return;

    try {
      await fetch(`${API_BASE}/blogs/${blog.id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      router.push('/feed');
    } catch {
      alert('Failed to delete blog.');
    }
  };

  const handleUpdate = async () => {
    if (!blog || !token) return;

    try {
      const res = await fetch(
        `${API_BASE}/blogs/${blog.id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ content: editContent }),
        }
      );

      if (!res.ok) throw new Error();

      const updated = await res.json();
      setBlog(updated);
      setIsEditing(false);
    } catch {
      alert('Failed to update blog.');
    }
  };

  const handleAddComment = async () => {
    if (!blog || !token || !newComment.trim()) return;

    const tempComment: Comment = {
      id: Math.random().toString(),
      content: newComment,
      createdAt: new Date().toISOString(),
      user: { email: 'You' },
    };

    setComments((prev) => [tempComment, ...prev]);
    setNewComment('');

    try {
      const res = await fetch(
        `${API_BASE}/blogs/${blog.id}/comments`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ content: tempComment.content }),
        }
      );

      if (!res.ok) throw new Error();

      const savedComment = await res.json();

      setComments((prev) =>
        prev.map((c) =>
          c.id === tempComment.id ? savedComment : c
        )
      );
    } catch {
      setComments((prev) =>
        prev.filter((c) => c.id !== tempComment.id)
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f6f7fb]">
        <p className="text-gray-600 text-lg">
          Loading blog...
        </p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f6f7fb]">
        <p className="text-red-500 text-lg font-medium">
          Blog not found.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f7fb] px-6 py-12 text-gray-900">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8 border border-gray-200">

        <div className="flex justify-between items-start mb-4">
          <h1 className="text-3xl font-bold text-black">
            {blog.title}
          </h1>

          {isOwner && (
            <div className="flex gap-3">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="px-4 py-1 bg-blue-500 text-white rounded-lg text-sm"
              >
                Edit
              </button>

              <button
                onClick={handleDelete}
                className="px-4 py-1 bg-red-500 text-white rounded-lg text-sm"
              >
                Delete
              </button>
            </div>
          )}
        </div>

        <p className="text-gray-600 mb-6">
          By <span className="font-medium text-black">
            {blog.user.email}
          </span>{' '}
          • {new Date(blog.createdAt).toLocaleString()}
        </p>

        {isEditing ? (
          <div className="mb-6">
            <textarea
              value={editContent}
              onChange={(e) =>
                setEditContent(e.target.value)
              }
              className="w-full border p-3 rounded-lg"
              rows={6}
            />
            <button
              onClick={handleUpdate}
              className="mt-3 bg-black text-white px-4 py-2 rounded-lg"
            >
              Save Changes
            </button>
          </div>
        ) : (
          <div className="text-gray-800 leading-relaxed whitespace-pre-line mb-8">
            {blog.content}
          </div>
        )}

        <div className="flex gap-6 items-center mb-10">
          <button
            onClick={handleLike}
            className={`px-4 py-2 rounded-lg transition ${
              liked
                ? 'bg-yellow-400 text-black'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            👍 {likes}
          </button>

          <span className="text-gray-700">
            💬 {comments.length}
          </span>
        </div>

        <div className="border-t pt-6">
          <h2 className="text-xl font-semibold mb-4">
            Comments
          </h2>

          {token && (
            <div className="flex gap-3 mb-6">
              <input
                value={newComment}
                onChange={(e) =>
                  setNewComment(e.target.value)
                }
                placeholder="Write a comment..."
                className="flex-1 px-4 py-2 border rounded-lg text-black"
              />
              <button
                onClick={handleAddComment}
                className="bg-black text-white px-4 py-2 rounded-lg"
              >
                Post
              </button>
            </div>
          )}

          {comments.length === 0 && (
            <p className="text-gray-500">
              No comments yet.
            </p>
          )}

          <div className="space-y-4">
            {comments.map((comment) => (
              <div
                key={comment.id}
                className="bg-gray-100 p-4 rounded-lg"
              >
                <p className="text-gray-800">
                  {comment.content}
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  {comment.user.email} •{' '}
                  {new Date(
                    comment.createdAt
                  ).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}