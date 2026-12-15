"use client";

import { useMemo, useSyncExternalStore } from "react";
import { lessons } from "@/content/lessons";
import {
  previousProgressStorageKey,
  progressStorageEvent,
  progressStorageKey,
} from "@/lib/browserData";

let sessionProgress: string[] = [];

function stored() {
  try {
    return parse(localStorage.getItem(progressStorageKey) ?? "[]");
  } catch {
    return [];
  }
}

function snapshot() {
  return JSON.stringify([...new Set([...stored(), ...sessionProgress])]);
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(progressStorageEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(progressStorageEvent, callback);
  };
}

function parse(value: string): string[] {
  try {
    const data: unknown = JSON.parse(value);
    return Array.isArray(data)
      ? lessons
          .filter((lesson) => data.includes(lesson.slug))
          .map((lesson) => lesson.slug)
      : [];
  } catch {
    return [];
  }
}

export function useLearningProgress() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "[]");
  const completed = useMemo(() => parse(raw), [raw]);
  return {
    completed,
    complete(slug: string, remember: boolean) {
      if (!lessons.some((lesson) => lesson.slug === slug)) return;
      sessionProgress = [...new Set([...sessionProgress, slug])];
      if (remember) {
        try {
          const previous = parse(localStorage.getItem(previousProgressStorageKey) ?? "[]");
          sessionProgress = [...new Set([...sessionProgress, ...previous])];
          localStorage.setItem(progressStorageKey, snapshot());
          localStorage.removeItem(previousProgressStorageKey);
        } catch {
          // Progress remains available while the website is open.
        }
      }
      window.dispatchEvent(new Event(progressStorageEvent));
    },
    reset() {
      sessionProgress = [];
      try {
        localStorage.removeItem(progressStorageKey);
        localStorage.removeItem(previousProgressStorageKey);
        return true;
      } catch {
        return false;
      } finally {
        window.dispatchEvent(new Event(progressStorageEvent));
      }
    },
  };
}
