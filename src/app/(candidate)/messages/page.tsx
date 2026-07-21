"use client";

import React, { useState, useEffect, useRef } from "react";
import { useMockData } from "@/context/MockDataContext";
import { 
  Search, Send, MessageSquare, Paperclip, Smile, Image, 
  MoreVertical, CheckCheck, Circle, Check, RefreshCw
} from "lucide-react";

export default function MessagesPage() {
  const { chats, messages, currentUser, sendChatMessage } = useMockData();
  const [activeChatId, setActiveChatId] = useState(chats[0]?.id || "chat-1");
  const [inputText, setInputText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messageEndRef = useRef<HTMLDivElement>(null);

  const activeChat = chats.find(c => c.id === activeChatId) || chats[0];
  const activeMessages = messages.filter(m => m.chatId === activeChatId);

  // Scroll to bottom on new messages
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, activeChatId]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    // Send candidate message
    sendChatMessage(activeChatId, inputText);
    setInputText("");

    // Simulate Recruiter Automated Reply
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      let replyText = "Perfect! Let me review the schedule details inside the Interview Center. Feel free to prepare with our mock coding workspace.";
      if (activeChatId === "chat-2") {
        replyText = "The assessment limits are 45 minutes. It will check render triggers. Let me know if you run into any compilation logs.";
      }
      sendChatMessage(activeChatId, replyText);
    }, 2800);
  };

  const filteredChats = chats.filter(chat => 
    chat.participantName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-[calc(100vh-64px)] flex overflow-hidden">
      {/* 1. CHATS LIST SIDEBAR */}
      <div className="w-full md:w-80 h-full border-r border-border bg-card flex flex-col flex-shrink-0">
        <div className="p-4 border-b border-border">
          <h2 className="text-sm font-bold mb-3">Workspace Chats</h2>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-muted/40 border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 rounded-xl text-xs outline-none transition-all"
            />
          </div>
        </div>

        {/* Chats grid */}
        <div className="flex-1 overflow-y-auto divide-y divide-border scrollbar-thin">
          {filteredChats.map((chat) => {
            const active = chat.id === activeChatId;
            return (
              <div
                key={chat.id}
                onClick={() => setActiveChatId(chat.id)}
                className={`p-4 flex items-center justify-between cursor-pointer transition-all ${
                  active ? "bg-primary/5 border-l-4 border-primary" : "hover:bg-accent/40"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img src={chat.participantAvatar} alt={chat.participantName} className="w-9 h-9 rounded-full object-cover border border-border" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate leading-none text-slate-800 dark:text-slate-200">{chat.participantName}</p>
                    <p className="text-[10px] text-muted-foreground truncate mt-1.5 leading-snug">{chat.lastMessageText}</p>
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                  <span className="text-[9px] text-muted-foreground whitespace-nowrap">{chat.lastMessageTime}</span>
                  {chat.id === "chat-1" && !active && (
                    <span className="w-2 h-2 rounded-full bg-primary" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. ACTIVE CHAT DIALOG WINDOW */}
      <div className="hidden md:flex flex-1 h-full flex-col justify-between bg-background overflow-hidden relative">
        {/* Chat header */}
        {activeChat ? (
          <div className="p-4 border-b border-border bg-card flex items-center justify-between z-10 flex-shrink-0 shadow-xs">
            <div className="flex items-center gap-3">
              <img src={activeChat.participantAvatar} alt={activeChat.participantName} className="w-9 h-9 rounded-full object-cover border border-border" />
              <div>
                <h3 className="text-xs font-bold leading-none">{activeChat.participantName}</h3>
                <p className="text-[10px] text-muted-foreground mt-1">{activeChat.participantRole}</p>
              </div>
            </div>
            
            <button className="p-1.5 hover:bg-accent rounded-lg text-muted-foreground transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        ) : null}

        {/* Message Bubble logs */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
          {activeMessages.map((m) => {
            const isMe = m.senderId === currentUser?.id;
            return (
              <div key={m.id} className={`flex gap-3 max-w-xl ${isMe ? "ml-auto flex-row-reverse" : ""}`}>
                <img src={m.senderAvatar} alt={m.senderName} className="w-7 h-7 rounded-full object-cover border border-border flex-shrink-0" />
                <div className="space-y-1">
                  <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                    isMe
                      ? "bg-primary text-primary-foreground rounded-tr-none"
                      : "bg-card border border-border text-foreground rounded-tl-none"
                  }`}>
                    {m.text}
                  </div>
                  <div className={`flex items-center gap-1 text-[9px] text-muted-foreground ${isMe ? "justify-end" : ""}`}>
                    <span>{m.timestamp}</span>
                    {isMe && <CheckCheck className="w-3.5 h-3.5 text-primary" />}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-3 max-w-xl">
              <img src={activeChat.participantAvatar} alt={activeChat.participantName} className="w-7 h-7 rounded-full object-cover border border-border" />
              <div className="p-3 bg-card border border-border rounded-2xl rounded-tl-none flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 text-primary animate-spin" />
                <span className="text-[10px] text-muted-foreground">{activeChat.participantName} is writing response...</span>
              </div>
            </div>
          )}
          <div ref={messageEndRef} />
        </div>

        {/* Chat inputs */}
        <div className="p-4 border-t border-border bg-card flex items-center gap-2.5 z-10 flex-shrink-0 shadow-xs">
          <button className="p-2 hover:bg-accent rounded-lg text-muted-foreground transition-colors" title="Attach file">
            <Paperclip className="w-5 h-5" />
          </button>
          
          <input
            type="text"
            placeholder="Type a message..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") handleSend(); }}
            className="flex-1 px-4 py-2.5 bg-muted/40 border border-border focus:border-primary focus:ring-1 focus:ring-primary/20 rounded-xl text-xs outline-none transition-all"
          />
          
          <button
            onClick={handleSend}
            className="px-4 py-2.5 bg-primary text-primary-foreground font-bold rounded-xl flex items-center justify-center transition-all hover:bg-primary/95 shadow-xs"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
