"use client";

import { createContext , useContext, useState ,  } from "react";

interface ChatContextProps {
  selectedConversation: any | null;
  setSelectedConversation: (conv: any| null) => void;

  conversationData: any[];
  setConversationData: (data: any[]) => void;

  chatList: any[];
  setChatList: (chatList: any[]) => void;

}


const ChatContext = createContext<ChatContextProps | undefined>(undefined);


export function ChatProvider({children}:{children: React.ReactNode}) {
  const [selectedConversation, setSelectedConversation] = useState<any | null>(null);
  const [conversationData, setConversationData] = useState<any[]>([]);
  const [chatList, setChatList] = useState<any[]>([]);

  return (
    <ChatContext.Provider value={{ selectedConversation, setSelectedConversation, conversationData, setConversationData, chatList, setChatList }}>
      {children}
    </ChatContext.Provider>
  )
}


export const useChatContext = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChatContext must be used within a ChatProvider");
  }
  return context; 
}