"use client";

import React, { useState } from "react";
import { Check, Flame, Play, Sparkles } from "lucide-react";
import { Recipe, Step } from "@/data/recipes";
import StepTimer from "@/components/StepTimer";
import YoutubeModal from "@/components/YoutubeModal";

interface StepByStepWrapperProps {
  recipe: Recipe;
}

export default function StepByStepWrapper({ recipe }: StepByStepWrapperProps) {
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});
  const [isYoutubeModalOpen, setIsYoutubeModalOpen] = useState(false);

  // Toggle step completion status
  const toggleStep = (stepNumber: number) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepNumber]: !prev[stepNumber]
    }));
  };

  // Find the first uncompleted step to mark as "active"
  const activeStepNumber = recipe.steps.find((s) => !completedSteps[s.stepNumber])?.stepNumber || -1;

  return (
    <div className="space-y-6">
      {/* Watch Video Guide Header Card */}
      <div className="bg-gradient-to-r from-rose-500 to-orange-500 rounded-2xl p-5 text-white shadow-md flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="font-bold text-sm uppercase tracking-wider opacity-90">Visual Cooking Guide</h3>
          <p className="text-xs text-white/80">Need a step-by-step video demonstration?</p>
        </div>
        <button
          onClick={() => setIsYoutubeModalOpen(true)}
          className="flex items-center space-x-1.5 px-4 py-2 bg-white hover:bg-neutral-50 active:scale-[0.98] text-rose-600 text-xs font-black rounded-xl transition-all shadow-sm group"
        >
          <Play className="h-3.5 w-3.5 fill-current text-rose-500 group-hover:scale-105 transition-transform" />
          <span>Watch Video</span>
        </button>
      </div>

      {/* Cooking Assistant Cards */}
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
          
          {/* Progress bar */}
          <div className="text-xs font-bold bg-neutral-100 dark:bg-neutral-800 px-2.5 py-1 rounded-full text-neutral-600 dark:text-neutral-300">
            {Object.values(completedSteps).filter(Boolean).length} / {recipe.steps.length} Done
          </div>
        </div>

        {/* Step List */}
        <div className="space-y-4">
          {recipe.steps.map((step) => {
            const isCompleted = !!completedSteps[step.stepNumber];
            const isActive = step.stepNumber === activeStepNumber;

            return (
              <div
                key={step.stepNumber}
                onClick={() => !isCompleted && toggleStep(step.stepNumber)}
                className={`relative border rounded-2xl p-4 transition-all duration-300 cursor-pointer ${
                  isCompleted
                    ? "border-emerald-100 bg-emerald-50/10 dark:border-emerald-950/20 dark:bg-emerald-950/5 opacity-70"
                    : isActive
                    ? "border-orange-400 bg-orange-50/20 dark:border-orange-950/10 ring-2 ring-orange-400/10 shadow-sm"
                    : "border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50/50 dark:hover:bg-neutral-800/30"
                }`}
              >
                {/* Active Indicator Banner */}
                {isActive && (
                  <span className="absolute -top-2.5 right-4 inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[9px] font-black bg-orange-500 text-white uppercase tracking-wider shadow-sm">
                    <Sparkles className="h-2.5 w-2.5" />
                    <span>Active Step</span>
                  </span>
                )}

                <div className="flex items-start gap-3">
                  {/* Step Completion Circle */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleStep(step.stepNumber);
                    }}
                    className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 border transition-all mt-0.5 ${
                      isCompleted
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : isActive
                        ? "border-orange-400 bg-white dark:bg-neutral-800 text-transparent"
                        : "border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-transparent"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </button>

                  {/* Step instructions */}
                  <div className="flex-1 space-y-3">
                    <div>
                      <h4 className={`text-sm font-bold ${
                        isCompleted
                          ? "text-neutral-400 line-through"
                          : isActive
                          ? "text-neutral-800 dark:text-neutral-100"
                          : "text-neutral-700 dark:text-neutral-300"
                      }`}>
                        Step {step.stepNumber}: {step.title}
                      </h4>
                      <p className={`text-xs mt-1 leading-relaxed ${
                        isCompleted ? "text-neutral-400" : "text-neutral-600 dark:text-neutral-400"
                      }`}>
                        {step.instruction}
                      </p>
                    </div>

                    {/* Integrated Step Timer */}
                    {step.duration > 0 && (
                      <div className="pt-1.5">
                        <StepTimer
                          durationSeconds={step.duration}
                          onComplete={() => {
                            // Automatically check off step when timer completes!
                            setCompletedSteps((prev) => ({
                              ...prev,
                              [step.stepNumber]: true
                            }));
                          }}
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

      {/* Video Modal popup */}
      <YoutubeModal
        isOpen={isYoutubeModalOpen}
        onClose={() => setIsYoutubeModalOpen(false)}
        recipeTitle={recipe.title}
      />
    </div>
  );
}
