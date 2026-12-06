import Sidebar from "@/components/Sidebar";
import { ChatProvider } from "@/context/ChatContext";
import React from "react";

export default function layout({ children }: { children: React.ReactNode }) {
  return (
      <ChatProvider>
        <div className="grid grid-cols-[15%_85%] h-[100vh] ">
          <Sidebar />
          <div className="overflow-hidden">{children}</div>
          {/* <div className="flex "></div> */}
        </div>
      </ChatProvider>
  );
}
