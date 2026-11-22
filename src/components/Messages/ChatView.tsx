"use client";

import { useEffect, useRef, useState } from "react";
import socket from "@/src/lib/socket";

import {
  FiVideo,
  FiPhone,
  FiMoreVertical,
  FiSend,
  FiImage,
  FiPaperclip,
  FiSmile,
  FiX,
  FiSearch,
  FiEdit,
  FiCheck,
  FiCheckCircle,
  FiCircle,
  FiArrowLeft,
} from "react-icons/fi";
import { RiSendInsLine } from "react-icons/ri";
import { useChatContext } from "@/src/context/ChatContext";

interface Message {
  id: string;
  sender: string;
  message?: string;
  type: "text" | "image" | "video";
  mediaUrl?: string;
  createdAt: string;
  status?: "sent" | "delivered" | "seen";
}

interface Conversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  online: boolean;
  unread?: number;
}

const currentUser = "User A";

const conversations: Conversation[] = [
  {
    id: "1",
    name: "John Doe",
    avatar: "JD",
    lastMessage: "Hey, how are you?",
    time: "10:42 AM",
    online: true,
    unread: 2,
  },
  {
    id: "2",
    name: "Sarah Wilson",
    avatar: "SW",
    lastMessage: "That looks amazing!",
    time: "09:30 AM",
    online: true,
  },
  {
    id: "3",
    name: "Alex Morgan",
    avatar: "AM",
    lastMessage: "Let's catch up later.",
    time: "Yesterday",
    online: false,
  },
  {
    id: "4",
    name: "David Miller",
    avatar: "DM",
    lastMessage: "Sent you a video",
    time: "Yesterday",
    online: false,
  },
];

export default function ChatWindow() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  const [activeConversation, setActiveConversation] = useState<Conversation>(
    conversations[0],
  );

  const [search, setSearch] = useState("");

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [uploading, setUploading] = useState(false);
  const [mobileChatOpen, setMobileChatOpen] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { selectedConversation } = useChatContext();

  // Socket connection

  useEffect(() => {
    socket.connect();

    const handleMessage = (data: Message) => {
      setMessages((prev) => [...prev, data]);
    };

    socket.on("receive_message", handleMessage);

    return () => {
      socket.off("receive_message", handleMessage);
      socket.disconnect();
    };
  }, []);

  // Scroll to latest message

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // Select conversation

  const selectConversation = (conversation: Conversation) => {
    setActiveConversation(conversation);
    setMobileChatOpen(true);
    setMessages([]);
  };

  // Send text message

  const sendMessage = () => {
    if (!message.trim() || !socket.connected) return;

    const messageData: Message = {
      id: crypto.randomUUID(),
      sender: currentUser,
      message: message.trim(),
      type: "text",
      createdAt: new Date().toISOString(),
      status: "sent",
    };

    console.log("message data", messageData);
    console.log("convId", activeConversation)

    socket.emit("send_message", {
      ...messageData,
      conversationId: activeConversation.id,
    });

    setMessages((prev) => [...prev, messageData]);
    setMessage("");
  };

  // Select image or video

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/") && !file.type.startsWith("video/")) {
      alert("Please select an image or video.");
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      alert("Maximum file size is 50MB.");
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  // Remove attachment

  const removeSelectedFile = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(null);
    setPreviewUrl(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Upload media

  const sendMedia = async () => {
    if (!selectedFile || uploading) return;

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append("file", selectedFile);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      const { url } = await response.json();

      const messageData: Message = {
        id: crypto.randomUUID(),
        sender: currentUser,
        type: selectedFile.type.startsWith("image/") ? "image" : "video",
        mediaUrl: url,
        createdAt: new Date().toISOString(),
        status: "sent",
      };

      socket.emit("send_message", {
        ...messageData,
        conversationId: activeConversation.id,
      });

      setMessages((prev) => [...prev, messageData]);

      removeSelectedFile();
    } catch (error) {
      console.error(error);
    } finally {
      setUploading(false);
    }
  };

  const filteredConversations = conversations.filter((conversation) =>
    conversation.name.toLowerCase().includes(search.toLowerCase()),
  );

  const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className=" w-full h-full min-h-0 flex overflow-hidden border border-white/10 rounded-2xl backdrop-blur-xl">
      {selectedConversation ? (
        <main
          className={`flex-1 min-w-0 min-h-0 flex-col ${mobileChatOpen ? "flex" : "hidden md:flex"}`}
        >
          {/* Chat header */}

          <header className=" h-[76px] shrink-0 flex items-center justify-between px-4 md:px-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileChatOpen(false)}
                className="md:hidden"
              >
                <FiArrowLeft size={20} />
              </button>

              <div className="relative">
                <div className=" w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-sm font-semibold">
                  {selectedConversation.image ? 
                    <img src={selectedConversation.image} alt={selectedConversation.name} className="w-full h-full object-cover rounded-full" /> 
                    : selectedConversation.name.charAt(0)  
                }
                </div>

                {selectedConversation.isOnline && (
                  <span className="absolute bottom-0 right-0w-3 h-3 rounded-fullbg-green-400border-2 border-white " />
                )}
              </div>

              <div>
                <h2 className="text-sm font-semibold">
                  {selectedConversation.name}
                </h2>

                <p className="text-xs opacity-50 mt-1">
                  {selectedConversation.isOnline ? "Active now" : "Offline"}
                </p>
              </div>
            </div>

            {/* Header actions */}

            <div className="flex items-center gap-2 md:gap-4">
              <button className="w-9 h-9 rounded-xl flex items-center justify-center hover:border hover:border-white/20 transition">
                <FiPhone size={18} />
              </button>

              <button className=" w-9 h-9 rounded-xl flex items-center justify-center hover:border hover:border-white/20 transition">
                <FiVideo size={19} />
              </button>

              <button className=" w-9 h-9 rounded-xl flex items-center justify-center hover:border hover:border-white/20 transition">
                <FiMoreVertical size={19} />
              </button>
            </div>
          </header>

          {/* Message area */}

          <div className=" flex-1 min-h-0 overflow-y-auto px-4 md:px-8 py-6 flex flex-col gap-5">
            <div className="text-center py-3">
              <span className=" text-[10px] uppercase tracking-widest opacity-40">
                Today
              </span>
            </div>

            {messages.length === 0 && (
              <div
                className=" flex-1 flex flex-col items-center justify-center opacity-40 text-center">
                <div
                  className=" w-16 h-16 rounded-full border border-white/15 flex items-center justify-center mb-4">
                  <FiSend size={24} />
                </div>

                <h3 className="text-sm font-medium">Start a conversation</h3>

                <p className="text-xs mt-2">
                  Send a message to {activeConversation.name}
                </p>
              </div>
            )}

            {messages.map((msg, index) => {
              const isMine = msg.sender === currentUser;

              return (
                <div
                  key={`${msg.id}-${index}`}
                  className={`flex flex-colmax-w-[80%] md:max-w-[65%]${isMine ? "self-end items-end" : "self-start items-start"}`}
                >
                  <div className={`rounded-2xl overflow-hiddenborder border-white/15backdrop-blur-xl${isMine ? "rounded-br-sm border-violet-400/40" : "rounded-bl-sm"}`}
                  >
                    {msg.type === "text" && (
                      <p className=" px-4 py-3 text-sm leading-relaxed break-words">
                        {msg.message}
                      </p>
                    )}

                    {msg.type === "image" && msg.mediaUrl && (
                      <div className="p-1">
                        <img
                          src={msg.mediaUrl}
                          alt="Shared image"
                          className=" max-w-full max-h-[350px] rounded-xl object-cover"
                        />
                      </div>
                    )}

                    {msg.type === "video" && msg.mediaUrl && (
                      <div className="p-1">
                        <video
                          src={msg.mediaUrl}
                          controls
                          playsInline
                          preload="metadata"
                          className=" max-w-full max-h-[350px] rounded-xl"
                        />
                      </div>
                    )}
                  </div>

                  <div className=" flex items-center gap-1 mt-1 px-1">
                    <span className="text-[10px] opacity-40">
                      {formatTime(msg.createdAt)}
                    </span>

                    {isMine &&
                      (msg.status === "seen" ? (
                        <FiCheckCircle size={13} className="text-sky-400" />
                      ) : msg.status === "delivered" ? (
                        <FiCheckCircle size={13} className="opacity-60" />
                      ) : (
                        <FiCheck size={13} className="opacity-50" />
                      ))}
                  </div>
                </div>
              );
            })}

            <div ref={messagesEndRef} />
          </div>

          {/* Attachment preview */}

          {previewUrl && selectedFile && (
            <div className=" mx-5 mb-3 p-3 rounded-2xl border border-white/15 backdrop-blur-xl">
              <div className=" flex items-center justify-between mb-3">
                <span className="text-xs opacity-60">Attachment preview</span>

                <button onClick={removeSelectedFile}>
                  <FiX size={18} />
                </button>
              </div>

              {selectedFile.type.startsWith("image/") ? (
                <img
                  src={previewUrl}
                  alt="Preview"
                  className=" w-full max-h-48 object-contain rounded-xl"
                />
              ) : (
                <video
                  src={previewUrl}
                  controls
                  className="w-full max-h-48 rounded-xl"
                />
              )}

              <button
                onClick={sendMedia}
                disabled={uploading}
                className=" mt-3 w-full py-2.5 rounded-xl border border-violet-400/40 hover:border-violet-400 text-sm transition disabled:opacity-40 "
              >
                {uploading ? "Uploading..." : "Send attachment"}
              </button>
            </div>
          )}

          {/* Message input */}

          <footer className="shrink-0 p-4 md:p-5 border-t border-white/10">
            <div className=" flex items-center gap-3 px-4 py-3 rounded-2xl border border-white/15 backdrop-blur-xl focus-within:border-violet-400/50 transition">
              <input
                type="file"
                accept="image/*,video/*"
                ref={fileInputRef}
                onChange={handleFileSelect}
                className="hidden"
              />

              <button
                onClick={() => fileInputRef.current?.click()}
                className="opacity-50 hover:opacity-100 transition"
                title="Attach media"
              >
                <FiPaperclip size={19} />
              </button>

              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder={`Message ${activeConversation.name}...`}
                className=" flex-1 min-w-0 bg-transparent outline-none text-sm placeholder:opacity-40 "
              />

              <button className="opacity-50 hover:opacity-100 transition">
                <FiSmile size={19} />
              </button>

              <button
                onClick={sendMessage}
                disabled={!message.trim()}
                className=" w-10 h-10 rounded-xl border border-violet-400/40 flex items-center justify-center hover:border-violet-400 disabled:opacity-30 transition "
              >
                <FiSend size={17} />
              </button>
            </div>
          </footer>
        </main>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center f-poppins">
          <div className="w-28 h-28 rounded-full border-3 border-white/80 flex items-center justify-center ">
            <RiSendInsLine className="w-20 h-20 text-white/80 mt-2" />
          </div>
          <h2 className="text-xl font-semibold mt-2 text-white/30">
            Select a conversation to start chatting
          </h2>
        </div>
      )}
    </div>
  );
}
