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
  user: {
    email: string;
  };
  _count: {
    likes: number;
    comments: number;
  };
}

export default function FeedPage() {
  const router = useRouter();

  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem('token')
      : null;

  const LIMIT = 5;

  const fetchBlogs = async (currentPage: number) => {
    setLoading(true);
    try {
      const res = await fetch(
        `${API_BASE}/public/feed?page=${currentPage}&limit=${LIMIT}`
      );

      const data = await res.json();

      setBlogs(data?.data ?? []);
      setTotalPages(data?.totalPages ?? 1);
    } catch (err) {
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs(page);
  }, [page]);

  const handleLike = async (blogId: string) => {
    if (!token) return;

    setBlogs((prev) =>
      prev.map((blog) =>
        blog.id === blogId
          ? {
              ...blog,
              _count: {
                ...blog._count,
                likes: blog._count.likes + 1,
              },
            }
          : blog
      )
    );

    try {
      await fetch(`${API_BASE}/blogs/${blogId}/like`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch {
      // rollback if failed
      setBlogs((prev) =>
        prev.map((blog) =>
          blog.id === blogId
            ? {
                ...blog,
                _count: {
                  ...blog._count,
                  likes: blog._count.likes - 1,
                },
              }
            : blog
        )
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f7fb] px-6 py-12 text-gray-900">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-black">
          Public Feed
        </h1>

        {loading && (
          <p className="text-gray-600">Loading blogs...</p>
        )}

        {!loading && (!blogs || blogs.length === 0) && (
          <p className="text-gray-600">No blogs available.</p>
        )}

        <div className="space-y-6">
          {blogs?.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition"
            >
              <div
                onClick={() =>
                  router.push(`/blog/${blog.slug}`)
                }
                className="cursor-pointer"
              >
                <h2 className="text-xl font-semibold mb-2 text-black">
                  {blog.title}
                </h2>

                <p className="text-gray-700 mb-4">
                  {blog.content}
                </p>

                <div className="text-sm text-gray-600">
                  By {blog.user.email}
                </div>

                <div className="text-xs text-gray-500 mt-2">
                  {new Date(
                    blog.createdAt
                  ).toLocaleString()}
                </div>
              </div>

              <div className="flex gap-6 items-center mt-4">

                <button
                  onClick={() => handleLike(blog.id)}
                  className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 transition text-gray-800"
                >
                  👍 {blog._count.likes}
                </button>

                <span className="text-gray-600">
                  💬 {blog._count.comments}
                </span>

              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-4 mt-10">
          <button
            disabled={page === 1}
            onClick={() =>
              setPage((prev) => prev - 1)
            }
            className={`px-4 py-2 rounded-lg ${
              page === 1
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-black text-white'
            }`}
          >
            Previous
          </button>

          <span className="flex items-center text-gray-700 font-medium">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() =>
              setPage((prev) => prev + 1)
            }
            className={`px-4 py-2 rounded-lg ${
              page === totalPages
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-black text-white'
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}