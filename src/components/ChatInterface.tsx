import React, { useEffect, useRef } from "react";
import { AlertTriangle, BookOpen, User, Bot } from "lucide-react";

export interface ChatMessage {
  id: string;
  text: string;
  sender: "user" | "assistant";
  evidence_used?: { document_id: string; chunk_id: string }[];
  guardrail_triggered?: boolean;
}

interface ChatInterfaceProps {
  messages: ChatMessage[];
}

export default function ChatInterface({ messages }: ChatInterfaceProps) {
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 w-full overflow-y-auto p-4 md:p-8 pb-32 md:pb-32 space-y-6 flex flex-col transition-colors duration-300">
      {messages.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-slate-400 dark:text-slate-500">
          <p>Start a conversation with your health coach...</p>
        </div>
      ) : (
        messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col max-w-[85%] ${
              msg.sender === "user"
                ? "self-end items-end"
                : "self-start items-start"
            }`}
          >
            <div
              className={`flex items-end space-x-2 ${msg.sender === "user" ? "flex-row-reverse space-x-reverse" : "flex-row"}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm  ${msg.sender === "user" ? "bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-300" : "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-300"}`}
              >
                {msg.sender === "user" ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div
                className={`px-4 py-3 rounded-2xl shadow-sm text-[15px] leading-relaxed transition-colors duration-300 ${
                  msg.sender === "user"
                    ? "bg-blue-600 text-white rounded-br-sm dark:bg-blue-700"
                    : msg.guardrail_triggered
                      ? "bg-red-50 border border-red-200 text-red-900 rounded-bl-sm dark:bg-red-950/50 dark:border-red-900 dark:text-red-200"
                      : "bg-white border border-slate-100 text-slate-800 rounded-bl-sm dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100"
                }`}
              >
                {msg.text}
              </div>
            </div>

            {msg.guardrail_triggered && (
              <div className="mt-2 ml-10 flex items-center space-x-1 text-xs font-semibold text-red-600 dark:text-red-400 bg-red-100/50 dark:bg-red-900/30 px-2 py-1 rounded w-fit transition-colors duration-300">
                <AlertTriangle size={14} />
                <span>Urgent / High-Risk Safety Alert</span>
              </div>
            )}

            {msg.evidence_used && msg.evidence_used.length > 0 && (
              <div className="mt-2 ml-10 flex flex-col space-y-1">
                <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                  Sources
                </span>
                <div className="flex flex-wrap gap-2">
                  {msg.evidence_used.map((ev, i) => (
                    <div
                      key={i}
                      className="flex items-center space-x-1 text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 transition-colors duration-300"
                    >
                      <BookOpen size={10} />
                      <span>
                        {ev.document_id} ({ev.chunk_id})
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))
      )}
      <div ref={endOfMessagesRef} />
    </div>
  );
}
