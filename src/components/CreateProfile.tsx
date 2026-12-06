"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiCamera,
  FiCalendar,
  FiUser,
  FiAtSign,
  FiEdit3,
  FiArrowRight,
  FiCheck,
  FiX,
} from "react-icons/fi";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

type ProfileData = {
  username: string;
  dateOfBirth: string;
  bio: string;
  profileImage: File | null;
};

type CreateProfileProps = {
  onSubmit: (data: ProfileData) => Promise<void>;
};

export default function CreateProfile({ onSubmit }: CreateProfileProps) {

  const router = useRouter();

  const [formData, setFormData] = useState<ProfileData>({
    username: "",
    dateOfBirth: "",
    bio: "",
    profileImage: null,
  });



  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!formData.profileImage) {
      setPreview(null);
      return;
    }

    const objectUrl = URL.createObjectURL(formData.profileImage);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [formData.profileImage]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      return;
    }

    setError("");

    setFormData((prev) => ({
      ...prev,
      profileImage: file,
    }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const username = formData.username.trim();

    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
      setError(
        "Username must be 3–20 characters and contain only letters, numbers or underscores.",
      );
      return;
    }

    const dob = new Date(formData.dateOfBirth);
    const today = new Date();

    const minimumAgeDate = new Date(
      today.getFullYear() - 18,
      today.getMonth(),
      today.getDate(),
    );

    if (dob > minimumAgeDate) {
      setError("You must be at least 18 years old.");
      return;
    }

    setLoading(true);

    try {
      console.log("image", formData.profileImage);
      const result = await fetch("/api/profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.username,
          dob: formData.dateOfBirth,
          bio: formData.bio,
          image: formData.profileImage,
        }),
      });
      const data = await result.json();
      console.log("result", data.success);

      if (data.success) {
        toast.success("Profile created successfully!");
        router.push("/");
        return;
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const completion = [
    Boolean(formData.profileImage),
    Boolean(formData.username.trim()),
    Boolean(formData.dateOfBirth),
    Boolean(formData.bio.trim()),
  ].filter(Boolean).length;

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-violet-500/70 focus:ring-2 focus:ring-violet-500/10";

  return (
    <div className="w-full max-w-5xl mx-auto px-3">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#09090f]/90 shadow-2xl shadow-black/50 backdrop-blur-2xl"
      >
        {/* Background glow */}
        <div className="absolute -top-40 left-1/4 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-[0.85fr_1.4fr]">
          {/* LEFT SECTION */}
          <div className="relative flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/10 p-7 sm:p-9">
            <div>
              {/* Brand */}
              <div className="flex items-center gap-2 mb-10">
                <div className="h-8 w-8 rounded-full border border-violet-400/50 flex items-center justify-center">
                  <div className="h-3 w-3 rounded-full bg-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.9)]" />
                </div>

                <span className="text-xl font-bold tracking-[0.15em] text-white">
                  SPACE<span className="text-violet-400">.</span>
                </span>
              </div>

              {/* Heading */}
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 mb-4">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-violet-300">
                  Almost there
                </span>
              </span>

              <h1 className="text-3xl font-bold text-white leading-tight">
                Make Space
                <br />
                <span className="text-violet-400">your own.</span>
              </h1>

              <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                Create your identity, express yourself and connect with people
                who share your world.
              </p>

              {/* Profile image */}
              <div className="flex flex-col items-center mt-10">
                <div className="relative group">
                  <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 opacity-50 blur-xl group-hover:opacity-90 transition" />

                  <div className="relative h-32 w-32 rounded-full border-2 border-violet-400/40 bg-[#11111b] flex items-center justify-center overflow-hidden">
                    {preview ? (
                      <img
                        src={preview}
                        alt="Profile preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <FiUser className="text-5xl text-zinc-600" />
                    )}
                  </div>

                  <label
                    htmlFor="profileImage"
                    className="absolute bottom-1 right-1 h-10 w-10 flex items-center justify-center rounded-full bg-violet-600 border-4 border-[#09090f] text-white cursor-pointer hover:bg-violet-500 transition"
                  >
                    <FiCamera size={16} />
                  </label>

                  <input
                    id="profileImage"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </div>

                <p className="text-sm font-medium text-white mt-5">
                  Profile picture
                </p>

                <p className="text-xs text-zinc-500 mt-1">
                  JPG, PNG or WEBP · Max 5MB
                </p>

                {preview && (
                  <button
                    type="button"
                    onClick={() => {
                      setFormData((prev) => ({
                        ...prev,
                        profileImage: null,
                      }));
                    }}
                    className="flex items-center gap-1 text-xs text-red-400 mt-3 hover:text-red-300"
                  >
                    <FiX size={12} />
                    Remove image
                  </button>
                )}
              </div>
            </div>

            {/* Progress */}
            <div className="mt-10">
              <div className="flex justify-between text-xs mb-3">
                <span className="text-zinc-400">Profile completion</span>

                <span className="text-violet-300 font-medium">
                  {completion}/4
                </span>
              </div>

              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  animate={{ width: `${(completion / 4) * 100}%` }}
                  transition={{ duration: 0.3 }}
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-400"
                />
              </div>

              <p className="text-xs text-zinc-600 mt-4">
                Your journey starts with a single connection.
              </p>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="p-7 sm:p-9">
            <div className="flex items-center justify-between mb-8">
              <div className="">
                <h2 className="text-xl font-semibold text-white">
                  Personal information
                </h2>

                <p className="text-sm text-zinc-500 mt-1">
                  A few details to help others discover you.
                </p>
              </div>
              <button type="button" onClick={() => router.push("/")} className="flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-400 transition">
                Skip 
                <FiArrowRight className="inline-block ml-1 text-zinc-500" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username */}
              <div>
                <label className="block text-sm text-zinc-300 mb-2">
                  Username
                </label>

                <div className="relative">
                  <FiAtSign className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />

                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="your_username"
                    maxLength={20}
                    required
                    className={inputClass}
                  />
                </div>

                <p className="text-xs text-zinc-500 mt-2">
                  This will be your unique identity on Space.
                </p>
              </div>

              {/* Date of Birth */}
              <div>
                <label className="block text-sm text-zinc-300 mb-2">
                  Date of birth
                </label>

                <div className="relative">
                  <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />

                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    max={new Date().toISOString().split("T")[0]}
                    className={`${inputClass} [color-scheme:dark]`}
                  />
                </div>

                <p className="text-xs text-zinc-500 mt-2">
                  Your birthday will remain private.
                </p>
              </div>

              {/* Bio */}
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm text-zinc-300">About you</label>

                  <span className="text-xs text-zinc-500">
                    {formData.bio.length}/160
                  </span>
                </div>

                <div className="relative">
                  <FiEdit3 className="absolute left-4 top-4 text-zinc-500" />

                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    placeholder="Tell the world something about yourself..."
                    maxLength={160}
                    rows={5}
                    className={`${inputClass} resize-none py-3`}
                  />
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/20 transition hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  "Creating your profile..."
                ) : (
                  <>
                    Complete profile
                    <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-zinc-500">
                <FiCheck className="text-violet-400" />
                Your information is kept secure.
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
