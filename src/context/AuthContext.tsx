"use client";

// Auth state layer. Single source of truth for "is the user signed in".
// onAuthStateChanged drives `user`; the AuthGuard in (app)/layout reads it.
// Firebase init lives in @/lib/firebase — do NOT re-create it here.

import {
  type User as FirebaseUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from "firebase/auth";
import { createContext, ReactNode, useEffect, useMemo, useState } from "react";

import { auth } from "@/lib/firebase";
import { authService } from "@/services/authService";
import { RegisterRequest } from "@/types/api";

type AuthContextValue = {
  /** Firebase user, or null when signed out. */
  user: FirebaseUser | null;
  /** True until the first onAuthStateChanged fires (covers persisted-session rehydrate). */
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (body: RegisterRequest) => Promise<void>;
  signOut: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fires once on mount with the rehydrated (persisted) user, then on every auth change.
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      setUser(fbUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const value = useMemo<AuthContextValue>(() => {
    const signIn = async (email: string, password: string) => {
      await signInWithEmailAndPassword(auth, email, password);
    };

    // Backend creates the Firebase user (POST /user); then we sign in client-side to get a token.
    const signUp = async (body: RegisterRequest) => {
      await authService.register(body);
      await signIn(body.email, body.password);
    };

    const signOut = async () => {
      await firebaseSignOut(auth);
    };

    return { user, loading, signIn, signUp, signOut };
  }, [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
