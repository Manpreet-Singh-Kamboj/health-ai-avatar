"use client";
import { useMemo } from "react";
import Lottie from "lottie-react";

import botIdle from "../../public/bot_idle.json";
import botListening from "../../public/bot_listening.json";
import botThinking from "../../public/bot_thinking.json";
import botSpeaking from "../../public/bot_speaking.json";
import botSupportive from "../../public/bot_supportive.json";
import botWarning from "../../public/bot_warning.json";

import { EmotionState } from "../lib/mockBackend";

interface AvatarProps {
  state: EmotionState;
}

export default function Avatar({ state }: AvatarProps) {
  const currentAnimation = useMemo(() => {
    switch (state) {
      case "idle":
        return botIdle;
      case "listening":
        return botListening;
      case "thinking":
        return botThinking;
      case "speaking":
        return botSpeaking;
      case "supportive":
        return botSupportive;
      case "warning":
        return botWarning;
      default:
        return botIdle;
    }
  }, [state]);

  const stateStyles = useMemo(() => {
    switch (state) {
      case "idle":
        return "bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 shadow-md";
      case "listening":
        return "bg-blue-50 dark:bg-blue-900/20 border-blue-400 dark:border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)] animate-pulse";
      case "thinking":
        return "bg-orange-50 dark:bg-orange-900/20 border-orange-400 dark:border-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.5)] animate-pulse";
      case "speaking":
        return "bg-green-50 dark:bg-green-900/20 border-green-400 dark:border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.5)]";
      case "supportive":
        return "bg-teal-50 dark:bg-teal-900/20 border-teal-400 dark:border-teal-500 shadow-lg scale-105 transition-transform duration-500";
      case "warning":
        return "bg-red-50 dark:bg-red-900/20 border-red-500 dark:border-red-600 shadow-[0_0_20px_rgba(239,68,68,0.7)] animate-bounce";
      default:
        return "bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800";
    }
  }, [state]);

  return (
    <div className="flex flex-col items-center justify-center space-y-4 p-4">
      <div
        className={`w-64 h-64 rounded-full border-4 flex items-center justify-center overflow-hidden transition-all duration-300 ${stateStyles}`}
      >
        <Lottie
          animationData={currentAnimation}
          loop={true}
          style={{ width: "150%", height: "150%" }}
        />
      </div>
      <div className="px-4 py-2 bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 rounded-full text-xs font-bold uppercase tracking-widest opacity-80">
        Status: {state}
      </div>
    </div>
  );
}
