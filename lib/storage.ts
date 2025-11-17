import { UserInfo } from "@/types";

const STORAGE_KEY = "characterVault_userInfo";

export function loadUserInfo(): UserInfo | null {
  if (typeof window === "undefined") return null;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    return JSON.parse(stored) as UserInfo;
  } catch (error) {
    console.error("Error loading user info from localStorage:", error);
    return null;
  }
}

export function saveUserInfo(userInfo: UserInfo): void {
  if (typeof window === "undefined") return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userInfo));
  } catch (error) {
    console.error("Error saving user info to localStorage:", error);
  }
}

export function clearUserInfo(): void {
  if (typeof window === "undefined") return;
  
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error clearing user info from localStorage:", error);
  }
}

