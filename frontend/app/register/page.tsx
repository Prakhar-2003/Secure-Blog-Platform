"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    const data = await apiRequest("/auth/register", "POST", {
      email,
      password,
    });

    localStorage.setItem("token", data.accessToken);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex">

      {/* LEFT SIDE */}
      <div className="w-1/2 flex items-center justify-center bg-white px-20">
        <div className="max-w-md w-full">

          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Create Account
          </h1>

          <p className="text-gray-500 mb-10">
            Start organizing your workflow in minutes.
          </p>

          <input
            className="w-full mb-6 p-4 rounded-full border border-gray-300 bg-white text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="w-full mb-6 p-4 rounded-full border border-gray-300 bg-white text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handleRegister}
            className="w-full bg-black text-white py-4 rounded-full font-semibold text-lg hover:opacity-90 transition"
          >
            Register
          </button>

          <p className="text-center text-gray-500 mt-6">
            Already have an account?{" "}
            <span
              className="text-black font-semibold cursor-pointer"
              onClick={() => router.push("/login")}
            >
              Login
            </span>
          </p>

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-1/2 bg-[#e7efe9] flex flex-col items-center justify-center">

        <div className="relative w-72 h-72 mb-10 flex items-center justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4333/4333609.png"
            alt="Illustration"
            className="w-full h-full object-contain"
          />
        </div>

        <p className="text-gray-700 text-xl text-center max-w-sm leading-relaxed">
          Join SecureBlog and simplify your work
        </p>

      </div>
    </div>
  );
}