"use client";
import React, { useState, useMemo } from "react";
import { FiX, FiSearch, FiArrowRight, FiUsers } from "react-icons/fi";

const users = [
  {
    id: 1,
    name: "Alex Johnson",
    username: "@alexjohnson",
    avatar: "https://i.pravatar.cc/150?img=12",
    online: true,
  },
  {
    id: 2,
    name: "Sophia Williams",
    username: "@sophia",
    avatar: "https://i.pravatar.cc/150?img=47",
    online: false,
  },
  {
    id: 3,
    name: "Daniel Smith",
    username: "@danielsmith",
    avatar: "https://i.pravatar.cc/150?img=11",
    online: true,
  },
  {
    id: 4,
    name: "Emily Brown",
    username: "@emilybrown",
    avatar: "https://i.pravatar.cc/150?img=44",
    online: false,
  },
  {
    id: 5,
    name: "Ryan Cooper",
    username: "@ryancooper",
    avatar: "https://i.pravatar.cc/150?img=13",
    online: true,
  },
  {
    id: 6,
    name: "Olivia Martin",
    username: "@oliviamartin",
    avatar: "https://i.pravatar.cc/150?img=45",
    online: false,
  },
];

interface selectedUser{
  id:number;
  name:string;
  username:string;
  avatar:string;
  online:boolean;
}

const NewChat = () => {
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<selectedUser | null >(null);

  const filteredUsers = useMemo(() => {
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.username.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const handleStartChat = () => {
    if (!selectedUser) return;
    console.log(selectedUser);

    // onStartChat?.(selectedUser);
    // onClose?.();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      // onClick={onClose}
    >
      <div
        className="w-full max-w-[450px] bg-[var(--background)] text-[var(--foreground)] border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div>
            <h2 className="text-white font-semibold text-lg">
              New Conversation
            </h2>
            <p className="text-white/40 text-xs mt-1">
              Select someone to start chatting.
            </p>
          </div>

          <button
            // onClick={onClose}
            className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Search */}
        <div className="px-5 pt-5">
          <div className="flex items-center gap-3 bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 focus-within:border-white/30 transition">
            <FiSearch className="text-white/40" size={18} />

            <input
              type="text"
              placeholder="Search people..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent outline-none text-sm text-white placeholder:text-white/30"
            />

            {search && (
              <button onClick={() => setSearch("")}>
                <FiX className="text-white/40 hover:text-white" size={17} />
              </button>
            )}
          </div>
        </div>

        {/* User List */}
        <div className="px-5 pt-5 pb-3">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-medium text-white/40 uppercase tracking-wider">
              {search ? "Search Results" : "Suggested People"}
            </p>

            <span className="text-xs text-white/30">
              {filteredUsers.length} people
            </span>
          </div>

          <div className="h-[270px] overflow-y-auto space-y-1 pr-1 custom-scrollbar">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => {
                const isSelected = selectedUser?.id === user.id;

                return (
                  <button
                    key={user.id}
                    onClick={() =>
                      setSelectedUser(isSelected ? null : user)
                    }
                    className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all border ${
                      isSelected
                        ? "bg-white/10 border-white/20"
                        : "border-transparent hover:bg-white/[0.05]"
                    }`}
                  >
                    {/* Avatar */}
                    <div className="relative shrink-0">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-11 h-11 rounded-full object-cover"
                      />

                      {user.online && (
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#101010] rounded-full" />
                      )}
                    </div>

                    {/* User Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-white truncate">
                        {user.name}
                      </h3>

                      <p className="text-xs text-white/40 mt-1">
                        {user.username}
                      </p>
                    </div>

                    {/* Selection Indicator */}
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                        isSelected
                          ? "bg-white border-white"
                          : "border-white/20"
                      }`}
                    >
                      {isSelected && (
                        <span className="w-2 h-2 bg-black rounded-full" />
                      )}
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3">
                  <FiUsers className="text-white/30" size={22} />
                </div>

                <p className="text-white/70 text-sm font-medium">
                  No users found
                </p>

                <p className="text-white/30 text-xs mt-1">
                  Try searching with another name.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-white/10 flex items-center justify-between">
          <p className="text-xs text-white/40">
            {selectedUser
              ? `Selected: ${selectedUser.name}`
              : "Select a person to continue"}
          </p>

          <button
            onClick={handleStartChat}
            disabled={!selectedUser}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black text-sm font-semibold hover:bg-white/80 transition disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Start Chat
            <FiArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewChat;