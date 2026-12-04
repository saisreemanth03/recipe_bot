"use client";

import React, { useState } from "react";
import { Check, Flame, Play, Sparkles, Maximize2 } from "lucide-react";
import { Recipe } from "@/data/recipes";
import StepTimer from "@/components/StepTimer";
import YoutubeModal from "@/components/YoutubeModal";
import CookModeModal from "@/components/CookModeModal";
import AuthModal from "@/components/AuthModal";
import { useSessionStorage } from "@/hooks/useLocalStorage";
import { useAuth } from "@/hooks/useAuth";

interface StepByStepWrapperProps {
  recipe: Recipe;
}

export default function StepByStepWrapper({ recipe }: StepByStepWrapperProps) {
  const [completedSteps, setCompletedSteps] = useSessionStorage<Record<number, boolean>>(
    `recipe_steps_${recipe.id}`,
    {}
  );
  const { isAuthenticated } = useAuth();
  const [isYoutubeModalOpen, setIsYoutubeModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCookModeOpen, setIsCookModeOpen] = useState(false);

  const handleWatchVideoClick = () => {
    if (isAuthenticated) {
      setIsYoutubeModalOpen(true);
    } else {
      setIsAuthModalOpen(true);
    }
  };

  const toggleStep = (stepNumber: number) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepNumber]: !prev[stepNumber],
    }));
  };

  const markStepDone = (stepNumber: number) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepNumber]: true,
    }));
  };

  const activeStepNumber = recipe.steps.find((s) => !completedSteps[s.stepNumber])?.stepNumber || -1;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-rose-500 to-orange-500 rounded-2xl p-5 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <h3 className="font-bold text-sm uppercase tracking-wider opacity-90">
            Visual &amp; Hands-Free Guide
          </h3>
          <p className="text-xs text-white/85">
            Watch a video demo or launch full-screen Cook Mode
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsCookModeOpen(true)}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-neutral-950/90 hover:bg-neutral-950 active:scale-[0.98] text-white text-xs font-black rounded-xl transition-all shadow-sm cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5 text-orange-400" />
            <span>Start Cook Mode</span>
          </button>
          <button
            type="button"
            onClick={handleWatchVideoClick}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-white hover:bg-neutral-50 active:scale-[0.98] text-rose-600 text-xs font-black rounded-xl transition-all shadow-sm group cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current text-rose-500 group-hover:scale-105 transition-transform" />
            <span>Watch Video</span>
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 p-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-4 mb-5">
          <div>
            <h3 className="text-lg font-bold text-neutral-800 dark:text-neutral-100 flex items-center">
              <Flame className="h-5 w-5 mr-2 text-orange-500 animate-pulse" />
              Cooking Instructions
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
              Follow step-by-step with interactive timers
            </p>
          </div>

          <div className="text-xs font-bold bg-neutral-100 dark:bg-neutral-800 px-2.5 py-1 rounded-full text-neutral-600 dark:text-neutral-300">
            {Object.values(completedSteps).filter(Boolean).length} / {recipe.steps.length} Done
          </div>
        </div>

        <div className="space-y-4">
          {recipe.steps.map((step) => {
            const isCompleted = !!completedSteps[step.stepNumber];
            const isActive = step.stepNumber === activeStepNumber;

            return (
              <div
                key={step.stepNumber}
                className={`relative border rounded-2xl p-4 transition-all duration-300 ${
                  isCompleted
                    ? "border-emerald-100 bg-emerald-50/10 dark:border-emerald-950/20 dark:bg-emerald-950/5 opacity-75"
                    : isActive
                    ? "border-orange-400 bg-orange-50/20 dark:border-orange-950/10 ring-2 ring-orange-400/10 shadow-sm"
                    : "border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50/50 dark:hover:bg-neutral-800/30"
                }`}
              >
                {isActive && (
                  <span className="absolute -top-2.5 right-4 inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[9px] font-black bg-orange-500 text-white uppercase tracking-wider shadow-sm">
                    <Sparkles className="h-2.5 w-2.5" />
                    <span>Active Step</span>
                  </span>
                )}

                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => toggleStep(step.stepNumber)}
                    aria-label={
                      isCompleted
                        ? `Mark step ${step.stepNumber} incomplete`
                        : `Mark step ${step.stepNumber} complete`
                    }
                    className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 border transition-all mt-0.5 cursor-pointer ${
                      isCompleted
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : isActive
                        ? "border-orange-400 bg-white dark:bg-neutral-800 text-transparent"
                        : "border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-transparent"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </button>

                  <div className="flex-1 space-y-3">
                    <button
                      type="button"
                      onClick={() => toggleStep(step.stepNumber)}
                      className="w-full text-left cursor-pointer"
                    >
                      <h4
                        className={`text-sm font-bold ${
                          isCompleted
                            ? "text-neutral-400 line-through"
                            : isActive
                            ? "text-neutral-800 dark:text-neutral-100"
                            : "text-neutral-700 dark:text-neutral-300"
                        }`}
                      >
                        Step {step.stepNumber}: {step.title}
                      </h4>
                      <p
                        className={`text-xs mt-1 leading-relaxed ${
                          isCompleted
                            ? "text-neutral-400"
                            : "text-neutral-600 dark:text-neutral-400"
                        }`}
                      >
                        {step.instruction}
                      </p>
                    </button>

                    {step.duration > 0 && (
                      <div className="pt-1.5" onClick={(e) => e.stopPropagation()}>
                        <StepTimer
                          durationSeconds={step.duration}
                          onComplete={() => markStepDone(step.stepNumber)}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <YoutubeModal
        isOpen={isYoutubeModalOpen}
        onClose={() => setIsYoutubeModalOpen(false)}
        recipeTitle={recipe.title}
        videoQuery={recipe.videoQuery}
        youtubeVideoIds={recipe.youtubeVideoIds}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode="login"
        reason={`Sign in or create a free account to watch YouTube video guides for ${recipe.title}.`}
        onSuccess={() => setIsYoutubeModalOpen(true)}
      />

      <CookModeModal
        isOpen={isCookModeOpen}
        onClose={() => setIsCookModeOpen(false)}
        recipeTitle={recipe.title}
        steps={recipe.steps}
        completedSteps={completedSteps}
        onToggleStep={toggleStep}
        onMarkStepDone={markStepDone}
      />
    </div>
  );
}
