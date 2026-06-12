/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Bot, Sparkles, AlertCircle } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "ai",
      text: "Greetings, voyager of the digital continuum! I am Dhasin's synthesized digital twin assistant. Ask me anything about Dhasin's stack, education background, projects, or hire interest!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [pulseGlow, setPulseGlow] = useState(true);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  // Handle starter chips
  const starterQuestions = [
    "What is Dhasin's core tech stack?",
    "Tell me about the Coding Learning App",
    "Where is Dhasin pursuing his BE CSE?",
    "How do I hire or contact Dhasin?",
  ];

  const handleAskQuestion = async (question: string) => {
    if (isLoading) return;
    
    const userMessage: ChatMessage = {
      sender: "user",
      text: question,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: messages.concat(userMessage),
          userMessage: question,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text: data.text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      } else {
        throw new Error(data.error || "Communication disruption in backend telemetry");
      }
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: `[SYSTEM DIAGNOSTIC: Communication offline] Standard fallback active. You can email Dhasin directly at dhasin2006@gmail.com, or inspect projects at dhasin2006.vercel.app! Details of his stack include React, Node, Python, and C++.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const txt = inputText;
    setInputText("");
    handleAskQuestion(txt);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="ai-assistant-container">
      {/* Floating Activation Button */}
      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true);
            setPulseGlow(false);
          }}
          className={`glass-panel p-4 rounded-full flex items-center justify-center text-primary-fixed border border-primary/30 shadow-[0_0_20px_rgba(0,218,248,0.25)] hover:border-surface-tint hover:bg-primary/20 hover:shadow-[0_0_25px_rgba(0,218,248,0.5)] active:scale-95 transition-all duration-300 relative ${
            pulseGlow ? "animate-bounce" : ""
          }`}
          title="Talk with Dhasin's AI Agent"
          id="btn-ai-assistant-activate"
        >
          <Bot className="w-6 h-6 text-surface-tint" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
          </span>
          {pulseGlow && (
            <span className="absolute right-14 bg-surface/90 border border-outline/20 text-on-surface text-[11px] font-bold px-3 py-1 rounded-lg shadow-xl whitespace-nowrap backdrop-blur-md uppercase tracking-wider">
              Ask My AI Twin
            </span>
          )}
        </button>
      )}

      {/* Chat Window Panel */}
      {isOpen && (
        <div
          className="glass-panel w-[90vw] sm:w-[380px] h-[500px] rounded-2xl flex flex-col overflow-hidden border border-primary/40 shadow-[0_0_35px_rgba(0,218,248,0.15)] bg-surface-container-lowest/90"
          id="ai-assistant-panel"
        >
          {/* Header */}
          <div className="p-4 border-b border-outline/10 bg-surface/70 flex justify-between items-center bg-gradient-to-r from-surface to-surface-container">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-primary/10 rounded-lg border border-primary/30">
                <Bot className="w-4 h-4 text-surface-tint" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-primary-fixed flex items-center gap-1.5 font-display">
                  NEBULA TWIN <Sparkles className="w-3 h-3 text-secondary animate-pulse" />
                </div>
                <div className="text-[10px] text-on-surface-variant flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary animate-ping"></span>
                  Gemini-3.5-Flash Co-processor
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface rounded-md transition-all cursor-pointer"
              id="btn-ai-assistant-close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Feed */}
          <div
            ref={scrollRef}
            className="flex-1 p-4 overflow-y-auto space-y-4 max-h-[340px] text-[13px] leading-relaxed scrollbar-thin"
            id="ai-assistant-messages"
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl relative ${
                    msg.sender === "user"
                      ? "bg-surface-tint text-on-primary rounded-tr-none font-medium ml-8 shadow-sm"
                      : "bg-surface-container/80 border border-outline/15 text-on-surface rounded-tl-none mr-8"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                  <span className="text-[9px] text-on-surface-variant/75 mt-1 block text-right font-mono">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-center gap-2.5 text-on-surface-variant text-[11px] italic font-mono pl-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Establishing neural response pipeline...
              </div>
            )}
          </div>

          {/* Context prompts chips */}
          {messages.length < 3 && (
            <div className="p-3 bg-surface/40 border-t border-outline/10 flex flex-nowrap overflow-x-auto gap-2 scrollbar-none">
              {starterQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleAskQuestion(q)}
                  className="bg-surface-container-high/60 border border-outline/15 hover:border-primary/50 text-primary hover:text-primary-fixed text-[11px] px-3 py-1.5 rounded-lg whitespace-nowrap active:scale-95 transition-all text-left cursor-pointer"
                  id={`ai-chip-${i}`}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Text Input Footer Form */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-outline/15 bg-surface/80 flex items-center gap-2"
            id="ai-assistant-form"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Deploy a message to my AI twin..."
              className="flex-1 text-[13px] bg-surface-containerborder border-outline/10 hover:border-primary/30 focus:border-surface-tint rounded-xl px-4 py-2.5 text-on-surface placeholder-on-surface-variant/50 focus:outline-none transition-colors"
              id="input-ai-text"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className="bg-gradient-to-r from-primary to-surface-tint hover:shadow-[0_0_12px_rgba(0,218,248,0.4)] text-on-primary-fixed hover:opacity-90 active:scale-95 p-2.5 rounded-xl transition-all cursor-pointer disabled:opacity-45 disabled:pointer-events-none"
              id="btn-ai-send"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
