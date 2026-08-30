"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Play, Pause, RotateCcw, Check, Clock } from "lucide-react";

interface StepTimerProps {
  durationSeconds: number; // Duration of this step in seconds
  onComplete?: () => void; // Trigger when timer completes
}

export default function StepTimer({ durationSeconds, onComplete }: StepTimerProps) {
  const [timeLeft, setTimeLeft] = useState(durationSeconds);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Sound generator using Web Audio API (cross-browser compatible synthesizer chime)
  const playWebAudioChime = useCallback(() => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();

      // Create oscillator and gain node for clean chime envelope
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "sine";
      // Arpeggiate between C5 (523.25 Hz) and E5 (659.25 Hz) for a pleasant notification chime
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.12);

      // Volume envelope: fade out smoothly
      gainNode.gain.setValueAtTime(0.4, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.7);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.8);
    } catch (e) {
      console.warn("Web Audio API not supported or blocked by user interaction:", e);
    }
  }, []);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsActive(false);
            if (timerRef.current) clearInterval(timerRef.current);
            playWebAudioChime();
            if (onComplete) onComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft, playWebAudioChime, onComplete]);

  // Reset the timer state
  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsActive(false);
    setTimeLeft(durationSeconds);
  };

  // Toggle active state
  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsActive(!isActive);
  };

  // Formatting helpers
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${remainingSecs.toString().padStart(2, "0")}`;
  };

  const percentage = (timeLeft / durationSeconds) * 100;
  // Circular progress SVG values
  const radius = 24;
  const stroke = 3;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const isFinished = timeLeft === 0;

  return (
    <div
      className={`inline-flex items-center space-x-3 rounded-xl border px-3 py-1.5 shadow-sm transition-all duration-300 ${
        isFinished
          ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-950/50 dark:bg-emerald-950/20 dark:text-emerald-300"
          : isActive
          ? "border-rose-200 bg-rose-50/50 text-rose-800 dark:border-rose-950/50 dark:bg-rose-950/10 dark:text-rose-300"
          : "border-neutral-200 bg-neutral-50 text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900/50 dark:text-neutral-300"
      }`}
    >
      {/* Mini Progress Circle */}
      <div className="relative flex h-8 w-8 items-center justify-center">
        {isFinished ? (
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white animate-pulse">
            <Check className="h-4.5 w-4.5 stroke-[3]" />
          </div>
        ) : (
          <>
            <svg className="h-8 w-8 -rotate-90">
              <circle
                stroke="currentColor"
                strokeWidth={stroke}
                fill="transparent"
                r={normalizedRadius}
                cx={radius}
                cy={radius}
                className="opacity-20"
              />
              <circle
                stroke="currentColor"
                strokeWidth={stroke}
                strokeDasharray={circumference + " " + circumference}
                style={{ strokeDashoffset }}
                strokeLinecap="round"
                fill="transparent"
                r={normalizedRadius}
                cx={radius}
                cy={radius}
                className="transition-all duration-300"
              />
            </svg>
            <Clock className="absolute h-3 w-3 opacity-60" />
          </>
        )}
      </div>

      {/* Timer Text */}
      <span className="font-mono text-sm font-bold tracking-tight">
        {formatTime(timeLeft)}
      </span>

      {/* Timer Controls */}
      {!isFinished && (
        <div className="flex items-center space-x-1 border-l border-neutral-200 dark:border-neutral-700 pl-2">
          <button
            onClick={handleToggle}
            className={`rounded-lg p-1.5 transition-colors ${
              isActive
                ? "hover:bg-rose-100 text-rose-600 dark:hover:bg-rose-950/50"
                : "hover:bg-neutral-200 text-neutral-600 dark:hover:bg-neutral-800 dark:text-neutral-400"
            }`}
            aria-label={isActive ? "Pause timer" : "Start timer"}
          >
            {isActive ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 fill-current" />}
          </button>
          <button
            onClick={handleReset}
            className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-200 hover:text-neutral-600 dark:hover:bg-neutral-800 dark:hover:text-neutral-200 transition-colors"
            aria-label="Reset timer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {isFinished && (
        <span className="text-xs font-semibold uppercase tracking-wider animate-pulse text-emerald-600 dark:text-emerald-400">
          Finished!
        </span>
      )}
    </div>
  );
}
