"use client";
import React, { useState } from "react";
import Avatar from "@/components/Avatar";
import PushToTalk from "@/components/PushToTalk";
import ChatInterface, { ChatMessage } from "@/components/ChatInterface";
import FeedbackForm from "@/components/FeedbackForm";
import { getMockResponse, EmotionState } from "@/lib/mockBackend";
import { Send, Activity, Moon, Sun, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "next-themes";

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [avatarState, setAvatarState] = useState<EmotionState>("idle");
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [hasAutoOpenedFeedback, setHasAutoOpenedFeedback] = useState(false);
  const { theme, setTheme } = useTheme();

  const [isMobileChatOpen, setIsMobileChatOpen] = useState(false);

  const speak = (text: string, finalState: EmotionState) => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      setAvatarState(finalState);
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onstart = () => setAvatarState("speaking");
    utterance.onend = () => setAvatarState(finalState);
    utterance.onerror = () => setAvatarState(finalState);
    window.speechSynthesis.speak(utterance);
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      text: text,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setAvatarState("thinking");

    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setIsMobileChatOpen(true);
    }

    const response = await getMockResponse(text);
    const assistantMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      text: response.answer,
      sender: "assistant",
      evidence_used: response.evidence_used,
      guardrail_triggered: response.guardrail_triggered,
    };

    setMessages((prev) => {
      const newMsgs = [...prev, assistantMsg];
      const assistantCount = newMsgs.filter(
        (m) => m.sender === "assistant",
      ).length;
      if (assistantCount >= 5 && !hasAutoOpenedFeedback) {
        setTimeout(() => {
          setIsFeedbackOpen(true);
          setHasAutoOpenedFeedback(true);
        }, 3000);
      }
      return newMsgs;
    });

    speak(response.answer, response.emotion_state);
  };

  const handleRecordingStart = () => {
    if (typeof window !== "undefined" && window.speechSynthesis)
      window.speechSynthesis.cancel();
    setAvatarState("listening");
  };

  return (
    <main className="flex flex-col md:flex-row h-dvh w-full bg-background text-foreground overflow-hidden font-sans">
      <div className="md:hidden flex items-center justify-between p-4 border-b border-border bg-card/50 backdrop-blur-xl z-30 shrink-0">
        <div className="flex items-center space-x-2 text-primary">
          <Activity className="w-5 h-5" />
          <span className="font-bold tracking-tight text-lg">HealthAI</span>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsMobileChatOpen(!isMobileChatOpen)}
            className="font-semibold px-4"
          >
            {isMobileChatOpen ? "Avatar" : "Chat"}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsFeedbackOpen(true)}
          >
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div
        className={`flex-col border-r border-border bg-card/50 backdrop-blur-xl w-full md:w-[320px] lg:w-[380px] shrink-0 z-20 shadow-sm transition-all duration-300 ${isMobileChatOpen ? "hidden md:flex" : "flex flex-1 md:flex-none"}`}
      >
        <div className="hidden md:flex items-center justify-between p-4 border-b border-border/50">
          <div className="flex items-center space-x-2 text-primary">
            <Activity className="w-5 h-5" />
            <span className="font-bold tracking-tight text-lg">HealthAI</span>
          </div>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setIsFeedbackOpen(true)}
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center p-4 md:p-8 space-y-8 flex-1 overflow-hidden w-full">
          <div className="origin-center transition-all duration-500 transform scale-90 md:scale-100">
            <Avatar state={avatarState} />
          </div>
          <div className="w-full flex justify-center mt-4 md:mt-8">
            <PushToTalk
              onRecordingStart={handleRecordingStart}
              onTranscript={(text) => {
                if (text) handleSendMessage(text);
                else setAvatarState("idle");
              }}
              disabled={
                avatarState === "speaking" || avatarState === "thinking"
              }
            />
          </div>
        </div>
      </div>

      <div
        className={`flex-col flex-1 h-full relative bg-muted/20 dark:bg-background/95 ${isMobileChatOpen ? "flex" : "hidden md:flex"}`}
      >
        <ChatInterface messages={messages} />

        <div className="p-4 bg-transparent w-full z-10 absolute bottom-0 bg-linear-to-t from-background via-background to-transparent pt-12">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            className="flex items-center space-x-3 max-w-4xl mx-auto bg-background border border-border shadow-lg rounded-full p-1.5"
          >
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask anything about your health..."
              className="flex-1 rounded-full px-4 h-11 border-0 focus-visible:ring-0 shadow-none text-[15px]"
              disabled={avatarState === "thinking"}
            />
            <Button
              type="submit"
              disabled={!inputText.trim() || avatarState === "thinking"}
              size="icon"
              className="h-11 w-11 rounded-full shrink-0 transition-transform active:scale-95"
            >
              <Send size={18} />
            </Button>
          </form>
          <p className="text-center text-[10px] text-muted-foreground/60 mt-3 font-medium pb-2">
            AI can make mistakes. Always verify with your clinician.
          </p>
        </div>
      </div>

      <FeedbackForm
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
      />
    </main>
  );
}
