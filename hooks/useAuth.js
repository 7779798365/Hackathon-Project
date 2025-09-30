// hooks/useAuth.js
"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../lib/firebase";
import { doc, getDoc } from "firebase/firestore";

const AuthContext = createContext({ user: null, loading: true });

export function AuthProvider({ children }) {
  const [state, setState] = useState({ user: null, loading: true });

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setState({ user: null, loading: false });
        return;
      }
      try {
        const snap = await getDoc(doc(db, "users", user.uid));
        const userDoc = snap.exists() ? snap.data() : {};
        setState({ user: { uid: user.uid, email: user.email, ...userDoc }, loading: false });
      } catch (e) {
        console.error("Failed to load user doc", e);
        setState({ user: { uid: user.uid, email: user.email }, loading: false });
      }
    });
    return () => unsub();
  }, []);

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}