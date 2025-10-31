import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // ✅ Dynamic API base (works in dev + production)
  const base = import.meta.env.VITE_API_URL || "http://localhost:5000/";
  const API_BASE = `${base.replace(/\/$/, "")}/api`;

  console.log("🔗 Using API:", API_BASE);

  // ✅ Login function
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.warn("Please fill in both fields");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("Response:", data);

      if (res.ok && data.user) {
        toast.success("Login successful! 🎉");
        localStorage.setItem("user", JSON.stringify(data.user));

        // Redirect after toast
        setTimeout(() => navigate("/dashboard"), 1200);
      } else {
        toast.error(data.message || "Invalid credentials");
      }
    } catch (err) {
      console.error("Login Error:", err);
      toast.error("Server error. Try again later.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* LEFT SIDE: LOGIN FORM */}
      <div className="flex-1 flex items-center justify-center bg-white p-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 mb-6">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="white"
                className="w-8 h-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-3A2.25 2.25 0 008.25 5.25V9m9 0H6.75m12.75 0v9A2.25 2.25 0 0017.25 20.25H6.75A2.25 2.25 0 004.5 18V9m12.75 0H6.75"
                />
              </svg>
            </div>
            <h1 className="text-3xl font-bold">Welcome Back</h1>
            <p className="text-gray-500 mt-2">
              Sign in to continue your learning journey
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:ring-2 focus:ring-indigo-400 outline-none"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                type="password"
                className="w-full h-11 border border-gray-300 rounded-lg px-3 focus:ring-2 focus:ring-indigo-400 outline-none"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-lg hover:opacity-90 transition"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-4">
            Don't have an account?{" "}
            <Link
              to="/"
              className="text-indigo-600 hover:underline font-medium"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>

      {/* RIGHT SIDE: IMAGE / INFO PANEL */}
      <div className="hidden lg:flex flex-1 items-center justify-center p-8 bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 text-white">
        <div className="max-w-md text-center">
          <h2 className="text-4xl font-bold mb-4">Welcome Back</h2>
          <p className="text-lg opacity-90">
            Continue building your skills and track your progress effortlessly.
          </p>
        </div>
      </div>

      <ToastContainer position="top-center" autoClose={1500} />
    </div>
  );
};

export default Login;
