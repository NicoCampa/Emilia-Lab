"use client";

import { useMemo, useSyncExternalStore } from "react";
import { lessons } from "@/content/lessons";

const key = "emilia-learning:v1";
const eventName = "emilia-learning-change";
let memory = "[]";

function snapshot() {
  try {
    return window.localStorage.getItem(key) ?? memory;
  } catch {
    return memory;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(eventName, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(eventName, callback);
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

function save(completed: string[]) {
  memory = JSON.stringify(completed);
  try {
    window.localStorage.setItem(key, memory);
  } catch {
    /* Progress remains available for this session. */
  }
  window.dispatchEvent(new Event(eventName));
}

export function useLearningProgress() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "[]");
  const completed = useMemo(() => parse(raw), [raw]);
  return {
    completed,
    complete(slug: string) {
      if (!lessons.some((lesson) => lesson.slug === slug)) return;
      const current = parse(snapshot());
      if (!current.includes(slug)) save([...current, slug]);
    },
    reset() {
      save([]);
    },
  };
}
