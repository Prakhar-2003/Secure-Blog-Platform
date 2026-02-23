"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const data = await apiRequest("/auth/login", "POST", {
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
            Welcome back!
          </h1>

          <p className="text-gray-500 mb-10">
            Simplify your workflow and boost your productivity.
            Get started for free.
          </p>

          {/* EMAIL INPUT */}
          <input
            className="w-full mb-6 p-4 rounded-full border border-gray-300 bg-white text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* PASSWORD INPUT */}
          <input
            className="w-full mb-6 p-4 rounded-full border border-gray-300 bg-white text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="text-right text-sm text-gray-500 mb-6 cursor-pointer hover:text-black">
            Forgot Password?
          </div>

          <button
            onClick={handleLogin}
            className="w-full bg-black text-white py-4 rounded-full font-semibold text-lg hover:opacity-90 transition"
          >
            Login
          </button>

          <div className="flex items-center my-8">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="px-4 text-gray-400 text-sm">
              or continue with
            </span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          <div className="flex justify-center space-x-6 mb-8">
            <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white font-bold cursor-pointer">
              G
            </div>
            <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white font-bold cursor-pointer">
              
            </div>
            <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white font-bold cursor-pointer">
              f
            </div>
          </div>

          <p className="text-center text-gray-500">
            Not a member?{" "}
            <span
              className="text-black font-semibold cursor-pointer"
              onClick={() => router.push("/register")}
            >
              Register now
            </span>
          </p>

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-1/2 bg-[#e7efe9] flex flex-col items-center justify-center relative">

        {/* Floating Avatar Top */}
        <div className="absolute top-10 left-20 w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-lg">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="avatar"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Floating Avatar Bottom */}
        <div className="absolute bottom-32 right-16 w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-lg">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="avatar"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Main Illustration */}
        <div className="relative w-72 h-72 mb-10 flex items-center justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4333/4333609.png"
            alt="Illustration"
            className="w-full h-full object-contain"
          />
        </div>

        <p className="text-gray-700 text-xl text-center max-w-sm leading-relaxed">
          Make your work easier and organized
          <br />
          with SecureBlog
        </p>

      </div>
    </div>
  );
}