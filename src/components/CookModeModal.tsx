"use client";

import React, { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Check,
  Flame,
  Smartphone,
} from "lucide-react";
import type { Step } from "@/data/recipes";
import StepTimer from "@/components/StepTimer";

interface CookModeModalProps {
  isOpen: boolean;
  onClose: () => void;
  recipeTitle: string;
  steps: Step[];
  completedSteps: Record<number, boolean>;
  onToggleStep: (stepNumber: number) => void;
  onMarkStepDone: (stepNumber: number) => void;
}

export default function CookModeModal({
  isOpen,
  onClose,
  recipeTitle,
  steps,
  completedSteps,
  onToggleStep,
  onMarkStepDone,
}: CookModeModalProps) {
  const firstPendingIndex = Math.max(
    0,
    steps.findIndex((s) => !completedSteps[s.stepNumber])
  );
  const [currentIndex, setCurrentIndex] = useState(firstPendingIndex);
  const [wakeLockActive, setWakeLockActive] = useState(false);

  const safeIndex = Math.min(Math.max(0, currentIndex), Math.max(0, steps.length - 1));
  const currentStep = steps[safeIndex];

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(steps.length - 1, prev + 1));
  }, [steps.length]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let sentinel: WakeLockSentinel | null = null;
    let cancelled = false;

    const requestWakeLock = async () => {
      try {
        if ("wakeLock" in navigator) {
          sentinel = await navigator.wakeLock.request("screen");
          if (!cancelled) {
            setWakeLockActive(true);
          } else {
            await sentinel.release();
          }
        }
      } catch {
        if (!cancelled) setWakeLockActive(false);
      }
    };

    void requestWakeLock();

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && !cancelled) {
        void requestWakeLock();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") handleNext();
      else if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelled = true;
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("keydown", handleKeyDown);
      setWakeLockActive(false);
      if (sentinel) {
        void sentinel.release().catch(() => {});
      }
    };
  }, [isOpen, onClose, handleNext, handlePrev]);

  if (!currentStep) return null;

  const isCompleted = !!completedSteps[currentStep.stepNumber];
  const doneCount = steps.filter((s) => completedSteps[s.stepNumber]).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-neutral-950 text-white"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cook-mode-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col flex-1 h-full"
          >
            {/* Top Bar */}
            <header className="px-4 sm:px-8 py-4 border-b border-neutral-800 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-orange-400">
                  <Flame className="h-4 w-4" />
                  <span>Hands-Free Cook Mode</span>
                  {wakeLockActive && (
                    <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] border border-emerald-500/30">
                      <Smartphone className="h-3 w-3" />
                      <span>Screen Awake</span>
                    </span>
                  )}
                </div>
                <h2 id="cook-mode-title" className="text-base sm:text-lg font-black truncate mt-0.5">
                  {recipeTitle}
                </h2>
              </div>

              <div className="flex items-center space-x-3 shrink-0">
                <span className="text-xs font-bold bg-neutral-800 px-3 py-1.5 rounded-full text-neutral-300">
                  {doneCount} / {steps.length} Done
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Exit cook mode"
                  className="p-2.5 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-200 transition cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </header>

            {/* Step Progress Dots */}
            <div className="px-4 sm:px-8 pt-4 flex items-center gap-1.5 max-w-4xl mx-auto w-full">
              {steps.map((step, idx) => {
                const stepDone = !!completedSteps[step.stepNumber];
                const isCurrent = idx === safeIndex;
                return (
                  <button
                    key={step.stepNumber}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to step ${step.stepNumber}`}
                    className={`h-2 flex-1 rounded-full transition-all cursor-pointer ${
                      isCurrent
                        ? "bg-orange-500 scale-y-125"
                        : stepDone
                        ? "bg-emerald-500"
                        : "bg-neutral-800 hover:bg-neutral-700"
                    }`}
                  />
                );
              })}
            </div>

            {/* Active Step Body */}
            <main className="flex-1 flex flex-col justify-center max-w-4xl mx-auto w-full px-6 py-8 overflow-y-auto">
              <div className="space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-black bg-orange-500/20 text-orange-300 border border-orange-500/30 uppercase tracking-wider">
                    Step {currentStep.stepNumber} of {steps.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleStep(currentStep.stepNumber)}
                    className={`inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      isCompleted
                        ? "bg-emerald-500 text-white border-emerald-500"
                        : "bg-neutral-900 text-neutral-300 border-neutral-700 hover:border-emerald-500"
                    }`}
                  >
                    <Check className="h-4 w-4" />
                    <span>{isCompleted ? "Completed" : "Mark Step Done"}</span>
                  </button>
                </div>

                <h3 className="text-2xl sm:text-4xl font-black leading-tight text-white">
                  {currentStep.title}
                </h3>

                <p className="text-lg sm:text-2xl text-neutral-200 leading-relaxed font-medium">
                  {currentStep.instruction}
                </p>

                {currentStep.duration > 0 && (
                  <div className="pt-2">
                    <StepTimer
                      key={currentStep.stepNumber}
                      durationSeconds={currentStep.duration}
                      onComplete={() => onMarkStepDone(currentStep.stepNumber)}
                    />
                  </div>
                )}
              </div>
            </main>

            {/* Footer Controls */}
            <footer className="px-4 sm:px-8 py-5 border-t border-neutral-800 bg-neutral-900/70">
              <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={safeIndex === 0}
                  className="inline-flex items-center space-x-2 px-5 py-3 rounded-2xl bg-neutral-800 hover:bg-neutral-700 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-bold transition cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                  <span>Previous</span>
                </button>

                <span className="hidden sm:inline text-xs text-neutral-400">
                  Use Left / Right arrow keys to navigate • Esc to exit
                </span>

                {safeIndex < steps.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      onMarkStepDone(currentStep.stepNumber);
                      handleNext();
                    }}
                    className="inline-flex items-center space-x-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white text-sm font-bold shadow-lg transition cursor-pointer"
                  >
                    <span>Done &amp; Next</span>
                    <ChevronRight className="h-5 w-5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onMarkStepDone(currentStep.stepNumber);
                      onClose();
                    }}
                    className="inline-flex items-center space-x-2 px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold shadow-lg transition cursor-pointer"
                  >
                    <Check className="h-5 w-5" />
                    <span>Finish Cooking</span>
                  </button>
                )}
              </div>
            </footer>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
