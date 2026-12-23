"use client";
import { useSyncExternalStore } from "react";

/** The name a visitor typed into the seal. It lives in their browser and is never sent anywhere. */
const KEY = "seal-name";
const EVENT = "seal-name";
export const MAX_NAME = 40;
let memory = "";

function read() {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}

export function setVisitorName(name: string) {
  memory = name.slice(0, MAX_NAME);
  try {
    localStorage.setItem(KEY, memory);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useVisitorName() {
  return useSyncExternalStore(subscribe, read, () => "");
}
