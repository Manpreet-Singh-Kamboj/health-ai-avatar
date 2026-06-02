"use client";
import React, { useState, useEffect, useRef } from "react";
import { Mic, MicOff } from "lucide-react";

type SpeechRecognition = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  onresult:
    | ((event: {
        results: {
          [index: number]: { [index: number]: { transcript: string } };
        };
      }) => void)
    | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
};

function getSpeechRecognitionConstructor():
  | (new () => SpeechRecognition)
  | undefined {
  if (typeof window === "undefined") return undefined;
  const w = window as Window & {
    SpeechRecognition?: new () => SpeechRecognition;
    webkitSpeechRecognition?: new () => SpeechRecognition;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}

interface PushToTalkProps {
  onTranscript: (text: string) => void;
  onRecordingStart: () => void;
  disabled?: boolean;
}

export default function PushToTalk({
  onTranscript,
  onRecordingStart,
  disabled,
}: PushToTalkProps) {
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const [speechSupported, setSpeechSupported] = useState(true);

  useEffect(() => {
    setSpeechSupported(getSpeechRecognitionConstructor() !== undefined);
    const SpeechRecognition = getSpeechRecognitionConstructor();
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      onTranscript(event.results[0][0].transcript);
    };
    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setIsRecording(false);
    };
    recognition.onend = () => setIsRecording(false);

    recognitionRef.current = recognition;
    return () => {
      recognitionRef.current = null;
    };
  }, [onTranscript]);

  const handlePointerDown = (e: React.PointerEvent) => {
    const recognition = recognitionRef.current;
    if (disabled || !recognition) return;

    e.preventDefault();
    if (isRecording) return;

    onRecordingStart();
    try {
      recognition.start();
      setIsRecording(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    e.preventDefault();
    const recognition = recognitionRef.current;
    if (!isRecording || !recognition) return;

    recognition.stop();
    setIsRecording(false);
  };

  return (
    <div className="flex flex-col items-center">
      <button
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        disabled={disabled && !isRecording}
        className={`w-16 h-16 rounded-full flex items-center justify-center transition-all touch-none select-none ${
          isRecording
            ? "bg-red-500 text-white animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.6)] scale-110"
            : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg"
        } disabled:opacity-50 disabled:cursor-not-allowed`}
        title={
          speechSupported
            ? "Hold to Talk"
            : "Speech Recognition not supported in this browser"
        }
      >
        {isRecording ? <Mic size={28} /> : <MicOff size={28} />}
      </button>
      <span className="mt-2 text-xs text-slate-500 dark:text-slate-400 font-medium transition-colors duration-300">
        {isRecording ? "Listening..." : "Hold to Talk"}
      </span>
    </div>
  );
}
