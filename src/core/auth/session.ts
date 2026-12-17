"use client";
import { useSyncExternalStore } from "react";

// Demo only: replace with a real server session when the backend exists.
const KEY = "demo-email";
const EVENT = "demo-session";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export const useSession = () =>
  useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(KEY),
    () => null,
  );

export function signIn(email: string) {
  localStorage.setItem(KEY, email);
  window.dispatchEvent(new Event(EVENT));
}

export function signOut() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(EVENT));
}
