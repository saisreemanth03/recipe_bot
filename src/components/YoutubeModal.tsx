"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, Play, Globe, Check, ExternalLink, Lock } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useAuth } from "@/hooks/useAuth";

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

interface YoutubeModalProps {
  isOpen: boolean;
  onClose: () => void;
  recipeTitle: string;
  videoQuery?: string;
  youtubeVideoIds?: Partial<Record<string, string>>;
}

const LANGUAGES = [
  { code: "English", label: "English", native: "English" },
  { code: "Hindi", label: "Hindi", native: "हिन्दी" },
  { code: "Telugu", label: "Telugu", native: "తెలుగు" },
  { code: "Tamil", label: "Tamil", native: "தமிழ்" },
  { code: "Kannada", label: "Kannada", native: "ಕನ್ನಡ" },
  { code: "Malayalam", label: "Malayalam", native: "മലയാളം" },
  { code: "Bengali", label: "Bengali", native: "বাংলা" },
  { code: "Marathi", label: "Marathi", native: "मराठी" },
  { code: "Gujarati", label: "Gujarati", native: "ગુજરાતી" },
  { code: "Punjabi", label: "Punjabi", native: "ਪੰਜਾਬੀ" },
];

export default function YoutubeModal({
  isOpen,
  onClose,
  recipeTitle,
  videoQuery,
  youtubeVideoIds,
}: YoutubeModalProps) {
  const { isAuthenticated } = useAuth();
  const [preferredLanguage, setPreferredLanguage] = useLocalStorage<string>(
    "recipe-bot-language",
    ""
  );

  const searchBase = videoQuery || recipeTitle;
  const embeddedVideoId = preferredLanguage
    ? youtubeVideoIds?.[preferredLanguage]
    : undefined;

  const launchYoutubeSearch = (language: string) => {
    if (!isAuthenticated) return;
    const query = `${searchBase} ${language} recipe`.trim();
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleLanguageSelect = (language: string) => {
    if (!isAuthenticated) return;
    setPreferredLanguage(language);
    if (!youtubeVideoIds?.[language]) {
      launchYoutubeSearch(language);
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="youtube-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 max-h-[90vh] flex flex-col"
          >
            <div className="h-2 bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 shrink-0" />

            <div className="p-6 overflow-y-auto">
              <button
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 rounded-full p-2 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600 dark:hover:bg-neutral-800 dark:hover:text-neutral-200 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center space-x-3 mb-4 pr-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 dark:bg-rose-950/30 text-rose-500 shrink-0">
                  <YoutubeIcon className="h-6 w-6" />
                </div>
                <div>
                  <h3 id="youtube-modal-title" className="text-xl font-bold text-neutral-800 dark:text-neutral-100">
                    Watch Video Guide
                  </h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    Choose your preferred language for {recipeTitle}
                  </p>
                </div>
              </div>

              {!isAuthenticated ? (
                <div className="rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/60 dark:bg-rose-950/20 p-5 text-center space-y-4">
                  <div className="w-11 h-11 mx-auto rounded-2xl bg-white dark:bg-neutral-800 text-rose-500 flex items-center justify-center shadow-xs">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                      Sign In Required for YouTube Guides
                    </h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Recipes stay 100% open to browse—log in or sign up free to watch YouTube cooking videos.
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-2.5">
                    <Link
                      href="/login"
                      onClick={onClose}
                      className="px-4 py-2 rounded-xl text-xs font-bold border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-800 dark:text-neutral-100 hover:border-rose-400 transition"
                    >
                      Log In
                    </Link>
                    <Link
                      href="/signup"
                      onClick={onClose}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-xs hover:opacity-95 transition"
                    >
                      Sign Up Free
                    </Link>
                  </div>
                </div>
              ) : (
                <>
              {embeddedVideoId && (
                <div className="mb-5 space-y-2">
                  <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-neutral-200 dark:border-neutral-800">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${embeddedVideoId}`}
                      title={`${recipeTitle} (${preferredLanguage}) Video Guide`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                    />
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => launchYoutubeSearch(preferredLanguage)}
                      className="inline-flex items-center space-x-1 text-xs font-bold text-rose-500 hover:underline cursor-pointer"
                    >
                      <span>Open full YouTube search</span>
                      <ExternalLink className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              )}

              {preferredLanguage && !embeddedVideoId && (
                <div className="mb-5 rounded-xl bg-orange-50/50 dark:bg-orange-950/20 border border-orange-100 dark:border-orange-950/50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center space-x-2">
                      <Globe className="h-4 w-4 text-orange-500 shrink-0" />
                      <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                        Saved Preference:{" "}
                        <span className="font-bold text-orange-600 dark:text-orange-400">
                          {preferredLanguage}
                        </span>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => launchYoutubeSearch(preferredLanguage)}
                      className="flex items-center space-x-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors shadow-sm cursor-pointer shrink-0"
                    >
                      <Play className="h-3 w-3 fill-white" />
                      <span>Launch Guide</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 mb-5">
                {LANGUAGES.map((lang) => {
                  const isSelected = preferredLanguage === lang.code;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => handleLanguageSelect(lang.code)}
                      className={`flex flex-col items-start justify-between p-3.5 rounded-xl border text-left transition-all group cursor-pointer ${
                        isSelected
                          ? "border-rose-500 bg-rose-50/30 dark:bg-rose-950/10 ring-2 ring-rose-500/20"
                          : "border-neutral-200 hover:border-rose-200 dark:border-neutral-800 dark:hover:border-rose-950 bg-neutral-50/50 hover:bg-neutral-50 dark:bg-neutral-900/50 dark:hover:bg-neutral-900"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="text-sm font-bold text-neutral-800 dark:text-neutral-200 group-hover:text-rose-500 transition-colors">
                          {lang.label}
                        </span>
                        {isSelected && (
                          <div className="flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-white">
                            <Check className="h-2.5 w-2.5 stroke-[3]" />
                          </div>
                        )}
                      </div>
                      <span className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">
                        {lang.native}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center space-x-2 text-xs text-neutral-400 dark:text-neutral-500 justify-center border-t border-neutral-100 dark:border-neutral-800 pt-4">
                <YoutubeIcon className="h-4 w-4 text-rose-500" />
                <span>
                  {embeddedVideoId
                    ? "Plays embedded privacy-enhanced video or opens YouTube search"
                    : "Opens standard YouTube search query in a new window"}
                </span>
              </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
