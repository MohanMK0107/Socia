"use client";

import CreateProfile from "@/components/CreateProfile";

export default function CreateProfilePage() {
  const handleProfileSubmit = async (data: {
    username: string;
    dateOfBirth: string;
    bio: string;
    profileImage: File | null;
  }) => {
    console.log("Profile data:", data);

    // Connect your profile creation API here.
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-10">
      <CreateProfile onSubmit={handleProfileSubmit} />
    </main>
  );
}