"use client";

import "./globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Re-check token whenever route changes
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    window.location.href = "/login";
  };

  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50`}>
        <nav className="flex justify-between items-center px-10 py-5 bg-white shadow-sm">
          <h1 className="text-xl font-bold text-black tracking-wide">
            SecureBlog
          </h1>

          <div className="flex items-center space-x-8 text-sm font-medium">
            {isLoggedIn ? (
              <>
                <Link
                  href="/feed"
                  className="text-gray-600 hover:text-black transition"
                >
                  Feed
                </Link>

                <Link
                  href="/dashboard"
                  className="text-gray-600 hover:text-black transition"
                >
                  Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="text-red-500 hover:text-red-400 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-gray-600 hover:text-black transition"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  className="bg-black text-white px-4 py-2 rounded-full hover:opacity-90 transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </nav>

        <main>{children}</main>
      </body>
    </html>
  );
}