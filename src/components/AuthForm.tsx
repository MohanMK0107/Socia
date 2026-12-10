"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiUser,
} from "react-icons/fi";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
type AuthFormProps = {
  type: "login" | "signup";
};

export default function AuthForm({ type }: AuthFormProps) {
  const isLogin = type === "login";

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    try {
    } catch (error) {
      console.error("Authentication error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      {/* Brand */}
      <div className="text-center mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-3xl font-bold tracking-tight"
        >
          <span className="text-white">sp</span>
          <span className="text-violet-400">ace.</span>
        </Link>

        <h1 className="text-2xl font-semibold text-white mt-7">
          {isLogin ? "Welcome back" : "Create your account"}
        </h1>

        <p className="text-sm text-zinc-400 mt-2">
          {isLogin
            ? "Continue your journey through Space."
            : "Join Space and connect with your community."}
        </p>
      </div>

      {/* Form Card */}
      <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-7 shadow-2xl shadow-black/30 backdrop-blur-xl">
        {/* Decorative glow */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-40 h-40 bg-violet-600/20 blur-[80px] pointer-events-none" />

        {/* Form */}
        <form onSubmit={(e) => handleSubmit(e)} className="space-y-4">
          {!isLogin && (
            <div>
              <div>
                <label className="block text-sm text-zinc-300 mb-2">
                  First name
                </label>

                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    autoComplete="name"
                    className="w-full rounded-xl border border-white/10 bg-black/20 py-3 pl-11 pr-4 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-violet-500/70 focus:ring-2 focus:ring-violet-500/10"
                  />
                </div>
              </div>
              <div>
              <label className="block text-sm text-zinc-300 mb-2">
                  Last name
                </label>

                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    autoComplete="name"
                    className="w-full rounded-xl border border-white/10 bg-black/20 py-3 pl-11 pr-4 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-violet-500/70 focus:ring-2 focus:ring-violet-500/10"
                  />
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm text-zinc-300 mb-2">
              Email address
            </label>

            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                autoComplete="email"
                className="w-full rounded-xl border border-white/10 bg-black/20 py-3 pl-11 pr-4 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-violet-500/70 focus:ring-2 focus:ring-violet-500/10"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm text-zinc-300">Password</label>

              {isLogin && (
                <Link
                  href="/forgot-password"
                  className="text-xs text-violet-400 hover:text-violet-300 transition"
                >
                  Forgot password?
                </Link>
              )}
            </div>

            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                minLength={8}
                autoComplete={isLogin ? "current-password" : "new-password"}
                className="w-full rounded-xl border border-white/10 bg-black/20 py-3 pl-11 pr-12 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-violet-500/70 focus:ring-2 focus:ring-violet-500/10"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          {!isLogin && (
            <p className="text-xs text-zinc-500 leading-relaxed">
              By creating an account, you agree to our{" "}
              <Link href="/terms" className="text-violet-400 hover:underline">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-violet-400 hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            onSubmit={() => console.log("submitted")}
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/20 transition hover:from-violet-500 hover:to-indigo-500 hover:shadow-violet-900/40 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : isLogin
                ? "Sign in"
                : "Create account"}

            {!loading && (
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            )}
          </button>
        </form>
      </div>

      {/* Switch Auth Type */}
      <p className="text-center text-sm text-zinc-500 mt-6">
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <Link
          href={isLogin ? "/signup" : "/signin"}
          className="font-medium text-violet-400 hover:text-violet-300 transition"
        >
          {isLogin ? "Sign up" : "Sign in"}
        </Link>
      </p>

      <p className="text-center text-xs text-zinc-600 mt-8">
        Your space. Your people. Your stories.
      </p>
    </div>
  );
}
