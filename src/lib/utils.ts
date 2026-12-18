
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Base URL for the Demo Shop API, from the VITE_API_URL build-time env var.
// Defaults to a local backend on port 8000. No trailing slash.
export const API_BASE_URL: string = (
  (import.meta.env.VITE_API_URL as string | undefined) || "http://localhost:8000"
).replace(/\/+$/, "");

// Build a full API URL from a path. Accepts paths with or without a leading slash.
export function apiUrl(path: string): string {
  return `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function getSessionIdFromCookie() {
  const match = document.cookie.match(/(?:^|; )demoshop_session_id=([^;]*)/);
  if (match) return match[1];
  // If cookie missing, try to restore from localStorage
  const local = typeof window !== 'undefined' ? localStorage.getItem('demoshop_session_id') : null;
  if (local) {
    document.cookie = `demoshop_session_id=${local}; path=/; max-age=31536000`;
    return local;
  }
  return "";
}

// Ensures a session ID cookie exists, creates one if missing
// Prevent multiple simultaneous session creations
let sessionPromise: Promise<string> | null = null;

export async function ensureSessionId() {
  let sessionId = getSessionIdFromCookie();
  if (sessionId) {
    // Always sync cookie to localStorage if not already
    if (typeof window !== 'undefined') localStorage.setItem('demoshop_session_id', sessionId);
    return sessionId;
  }
  // If a session creation is already in progress, return the same promise
  if (sessionPromise) return sessionPromise;
  sessionPromise = (async () => {
    const cookieName = 'demoshop_session_id';
    // Try to get from localStorage first
    const local = typeof window !== 'undefined' ? localStorage.getItem(cookieName) : null;
    if (local) {
      document.cookie = `${cookieName}=${local}; path=/; max-age=31536000`;
      sessionPromise = null;
      return local;
    }
    // Generate a readable random session ID, e.g. "river-comet-mango"
    const words = [
      'apple', 'banana', 'cherry', 'delta', 'echo', 'foxtrot', 'golf', 'hotel', 'india', 'juliet',
      'kilo', 'lima', 'mango', 'november', 'oscar', 'papa', 'quebec', 'romeo', 'sierra', 'tango',
      'umbrella', 'victor', 'whiskey', 'xray', 'yankee', 'zulu', 'orange', 'peach', 'plum', 'berry',
      'cloud', 'river', 'mountain', 'forest', 'ocean', 'desert', 'prairie', 'meadow', 'valley', 'hill',
      'star', 'moon', 'sun', 'comet', 'nova', 'orbit', 'galaxy', 'asteroid', 'meteor', 'nebula'
    ];
    const pick = () => words[Math.floor(Math.random() * words.length)];
    const newSessionId = `${pick()}-${pick()}-${pick()}`;
    document.cookie = `${cookieName}=${newSessionId}; path=/; max-age=31536000`;
    if (typeof window !== 'undefined') localStorage.setItem(cookieName, newSessionId);
    sessionPromise = null;
    return newSessionId;
  })();
  return sessionPromise;
}