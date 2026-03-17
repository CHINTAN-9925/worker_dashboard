"use client";

/**
 * Auth Context for SevakID
 *
 * FIREBASE AUTH - When Firebase is ready:
 * 1. npm install firebase
 * 2. Create src/lib/firebase.ts with Firebase config
 * 3. Uncomment Firebase imports and calls below
 * 4. Remove dummy auth logic
 *
 * FIREBASE SETUP:
 * import { initializeApp } from 'firebase/app';
 * import { getAuth, signInWithPhoneNumber, RecaptchaVerifier } from 'firebase/auth';
 * const firebaseConfig = { ... your config from Firebase Console ... };
 * const app = initializeApp(firebaseConfig);
 * export const auth = getAuth(app);
 */

import React, { createContext, useContext, useState, useCallback } from "react";
import type { AuthUser } from "@/types";

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  // Phone OTP flow (Worker/Employer)
  sendOTP: (phone: string) => Promise<void>;
  verifyOTP: (otp: string) => Promise<boolean>;
  // Email/Password (Admin/Govt)
  loginWithEmail: (email: string, password: string, role: "admin" | "government") => Promise<boolean>;
  logout: () => void;
  pendingPhone: string | null;
}

const AuthContext = createContext<AuthContextType | null>(null);

// HARDCODED DEMO CREDENTIALS (remove when auth backend is ready)
const DEMO_ADMIN = { email: "admin@sevakid.in", password: "admin123" };
const DEMO_GOVT = { email: "govt@sevakid.in", password: "govt123" };
const DEMO_OTP = "1234"; // HARDCODED OTP - replace with Firebase OTP when ready

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [pendingPhone, setPendingPhone] = useState<string | null>(null);

  const sendOTP = useCallback(async (phone: string) => {
    setIsLoading(true);
    try {
      // FIREBASE OTP - UNCOMMENT when Firebase is ready:
      // const recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', { size: 'invisible' });
      // const confirmationResult = await signInWithPhoneNumber(auth, `+91${phone}`, recaptchaVerifier);
      // window._confirmationResult = confirmationResult;

      // MSG91 OTP alternative - UNCOMMENT when MSG91 is configured:
      // await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/send-otp`, {
      //   method: 'POST', body: JSON.stringify({ phone }), headers: { 'Content-Type': 'application/json' }
      // });

      // DUMMY: just store phone, OTP is hardcoded as "1234"
      setPendingPhone(phone);
      console.log(`DUMMY: OTP sent to ${phone}. Use "1234" to verify.`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const verifyOTP = useCallback(
    async (otp: string): Promise<boolean> => {
      setIsLoading(true);
      try {
        // FIREBASE OTP - UNCOMMENT when Firebase is ready:
        // const result = await window._confirmationResult.confirm(otp);
        // const idToken = await result.user.getIdToken();
        // const profile = await authAPI.verifyToken(idToken);
        // localStorage.setItem('sevakid_token', idToken);
        // setUser({ uid: result.user.uid, phone: pendingPhone!, role: 'worker' });
        // return true;

        // DUMMY: hardcoded OTP check
        if (otp === DEMO_OTP && pendingPhone) {
          const mockUser: AuthUser = {
            uid: `uid_${pendingPhone}`,
            phone: pendingPhone,
            role: "worker", // default; real app would check DB
          };
          setUser(mockUser);
          localStorage.setItem("sevakid_token", `dummy_token_${pendingPhone}`);
          localStorage.setItem("sevakid_role", "worker");
          return true;
        }
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    [pendingPhone]
  );

  const loginWithEmail = useCallback(
    async (email: string, password: string, role: "admin" | "government"): Promise<boolean> => {
      setIsLoading(true);
      try {
        // FIREBASE EMAIL AUTH - UNCOMMENT when Firebase is ready:
        // import { signInWithEmailAndPassword } from 'firebase/auth';
        // const result = await signInWithEmailAndPassword(auth, email, password);
        // const idToken = await result.user.getIdToken();
        // localStorage.setItem('sevakid_token', idToken);
        // setUser({ uid: result.user.uid, email, role });
        // return true;

        // DUMMY: hardcoded credentials
        const isAdmin = role === "admin" && email === DEMO_ADMIN.email && password === DEMO_ADMIN.password;
        const isGovt = role === "government" && email === DEMO_GOVT.email && password === DEMO_GOVT.password;

        if (isAdmin || isGovt) {
          const mockUser: AuthUser = { uid: `uid_${email}`, email, role };
          setUser(mockUser);
          localStorage.setItem("sevakid_token", `dummy_token_${role}`);
          localStorage.setItem("sevakid_role", role);
          return true;
        }
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const logout = useCallback(() => {
    // FIREBASE - UNCOMMENT: signOut(auth);
    setUser(null);
    localStorage.removeItem("sevakid_token");
    localStorage.removeItem("sevakid_role");
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isLoading, sendOTP, verifyOTP, loginWithEmail, logout, pendingPhone }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
