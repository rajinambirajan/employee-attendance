import React, { useState } from "react";
import api from "../api";
import useAuth from "../store/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const setAuth = useAuth((state) => state.setAuth);
  const [err, setErr] = useState("");
  const navigate = useNavigate(); // still here in case you need later

  const submit = async (e) => {
    e.preventDefault();
    setErr("");

    try {
      const { data } = await api.post("/auth/login", { email, password });

      // Save latest user & token
      setAuth(data.token, data.user);

      // 🔥 Hard reload to ensure fresh dashboard for the NEW user
      const target =
        data.user.role === "manager" ? "/manager" : "/employee";

      window.location.replace(target); // full reload with new user

      // (we don't need navigate() now, this line is enough)
    } catch (error) {
      setErr(error.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4">
      <div className="w-full max-w-md bg-white/95 backdrop-blur shadow-2xl rounded-2xl p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1 text-center">
          Employee Attendance System
        </h1>
        <p className="text-sm text-slate-500 mb-6 text-center">
          Login to manage your attendance
        </p>

        {err && (
          <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
            {err}
          </div>
        )}

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Password
            </label>
            <input
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 inline-flex items-center justify-center rounded-lg bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-indigo-700 transition-colors"
          >
            Sign in
          </button>
        </form>

        <p className="mt-4 text-xs text-center text-slate-500">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="font-medium text-indigo-600 hover:underline"
          >
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}
