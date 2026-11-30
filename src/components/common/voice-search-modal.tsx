"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Mic, MicOff, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SupportedLanguage, UI_TRANSLATIONS } from "@/lib/multilingual";

interface VoiceSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onResult: (query: string) => void;
  currentLang?: SupportedLanguage;
}

interface SpeechRecognitionEvent {
  results: {
    length: number;
    [index: number]: {
      [index: number]: { transcript: string };
      isFinal: boolean;
    };
  };
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  abort: () => void;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

export function VoiceSearchModal({
  isOpen,
  onClose,
  onResult,
  currentLang = "en",
}: VoiceSearchModalProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [selectedLocale, setSelectedLocale] = useState<string>("en-IN");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  const t = UI_TRANSLATIONS[currentLang] || UI_TRANSLATIONS.en;

  useEffect(() => {
    if (currentLang === "hi") {
      setSelectedLocale("hi-IN");
    } else if (currentLang === "ta") {
      setSelectedLocale("ta-IN");
    } else if (currentLang === "te") {
      setSelectedLocale("te-IN");
    } else {
      setSelectedLocale("en-IN");
    }
  }, [currentLang]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.abort();
      recognitionRef.current = null;
    }
    setIsListening(false);
  }, []);

  const startListening = useCallback(() => {
    setErrorMessage(null);
    setTranscript("");

    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionInstance; webkitSpeechRecognition?: new () => SpeechRecognitionInstance })
        .SpeechRecognition ||
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionInstance; webkitSpeechRecognition?: new () => SpeechRecognitionInstance })
        .webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setErrorMessage("Speech recognition is not supported in this browser. You can type your query or try Google Chrome.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = selectedLocale;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        let currentTranscript = "";
        for (let i = 0; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript(currentTranscript);

        if (event.results[0].isFinal) {
          setTimeout(() => {
            if (currentTranscript.trim()) {
              onResult(currentTranscript.trim());
              onClose();
            }
          }, 600);
        }
      };

      recognition.onerror = (event: { error: string }) => {
        if (event.error !== "no-speech") {
          setErrorMessage(`Mic error: ${event.error || "Permission required"}.`);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setErrorMessage("Microphone access could not be initialized.");
      setIsListening(false);
    }
  }, [onClose, onResult, selectedLocale]);

  useEffect(() => {
    if (!isOpen) {
      stopListening();
      setTranscript("");
      setErrorMessage(null);
      return;
    }

    startListening();

    return () => {
      stopListening();
    };
  }, [isOpen, selectedLocale, startListening, stopListening]);

  const handleSimulateVoice = (sampleText: string) => {
    setTranscript(sampleText);
    setTimeout(() => {
      onResult(sampleText);
      onClose();
    }, 500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl space-y-6 text-center"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Close voice search"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Language dialect selector */}
          <div className="flex items-center justify-center gap-2">
            <span className="text-xs text-slate-500 font-medium">Voice Language:</span>
            <div className="inline-flex rounded-full bg-slate-100 p-1 border border-slate-200">
              <button
                type="button"
                onClick={() => setSelectedLocale("en-IN")}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  selectedLocale === "en-IN"
                    ? "bg-white text-slate-950 shadow-2xs"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                English (India)
              </button>
              <button
                type="button"
                onClick={() => setSelectedLocale("hi-IN")}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  selectedLocale === "hi-IN"
                    ? "bg-white text-slate-950 shadow-2xs"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                हिन्दी (Hindi)
              </button>
            </div>
          </div>

          {/* Central Pulsing Mic Visualization */}
          <div className="relative flex items-center justify-center py-6">
            {isListening && (
              <>
                <motion.div
                  animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.05, 0.3] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute h-32 w-32 rounded-full bg-indigo-500/20 pointer-events-none"
                />
                <motion.div
                  animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.1, 0.5] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute h-24 w-24 rounded-full bg-purple-500/30 pointer-events-none"
                />
              </>
            )}

            <button
              type="button"
              onClick={isListening ? stopListening : startListening}
              className={`relative z-10 flex h-20 w-20 items-center justify-center rounded-full shadow-lg transition-transform active:scale-95 ${
                isListening
                  ? "bg-gradient-to-tr from-indigo-600 to-purple-600 text-white animate-pulse"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {isListening ? <Mic className="h-9 w-9" /> : <MicOff className="h-9 w-9" />}
            </button>
          </div>

          {/* Voice Prompt & Real-time Transcript */}
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-slate-950">
              {isListening ? t.listening : "Tap microphone to speak"}
            </h3>

            {transcript ? (
              <div className="rounded-2xl bg-indigo-50/80 border border-indigo-200/60 p-4 text-base font-semibold text-indigo-950 min-h-[56px] flex items-center justify-center shadow-2xs">
                &ldquo;{transcript}&rdquo;
              </div>
            ) : (
              <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                {t.listening_sub}
              </p>
            )}

            {errorMessage && (
              <p className="text-xs text-amber-600 font-medium pt-1">{errorMessage}</p>
            )}
          </div>

          {/* Quick Voice Demo Suggestions */}
          <div className="pt-2 border-t border-slate-100">
            <span className="text-[11px] font-semibold text-slate-400 block mb-2 uppercase tracking-wider">
              Or Try One-Click Simulated Query:
            </span>
            <div className="flex flex-wrap gap-1.5 justify-center">
              {[
                "Dell XPS Laptop at Terminal 3",
                "Rajdhani Express me chuta bag",
                "Wildcraft backpack in metro",
                "Gold pendant lost in flight",
              ].map((query) => (
                <button
                  key={query}
                  type="button"
                  onClick={() => handleSimulateVoice(query)}
                  className="text-xs px-2.5 py-1 rounded-full border border-slate-200/80 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 text-slate-700 transition-colors"
                >
                  &ldquo;{query}&rdquo;
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
