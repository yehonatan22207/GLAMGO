"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signOut,
  updateProfile,
  type User as FirebaseUser,
} from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db, isFirebaseConfigured } from "@/lib/firebase";
import { generateReferralCode } from "@/lib/utils";
import type { AppUser, UserRole } from "@/types";

interface AuthContextValue {
  firebaseUser: FirebaseUser | null;
  appUser: AppUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (fullName: string, email: string, password: string, role?: UserRole) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [appUser, setAppUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        const snap = await getDoc(doc(db, "users", user.uid));
        if (snap.exists()) {
          setAppUser(snap.data() as AppUser);
        }
      } else {
        setAppUser(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  async function createUserDoc(uid: string, fullName: string, email: string, role: UserRole = "customer") {
    const newUser: AppUser = {
      id: uid,
      role,
      fullName,
      email,
      favoriteProviderIds: [],
      beautyPoints: 0,
      referralCode: generateReferralCode(fullName),
      status: "active",
      createdAt: Date.now(),
    };
    await setDoc(doc(db, "users", uid), { ...newUser, createdAt: serverTimestamp() });
    setAppUser(newUser);
  }

  async function login(email: string, password: string) {
    if (!isFirebaseConfigured) throw new Error("Firebase is not configured yet.");
    await signInWithEmailAndPassword(auth, email, password);
  }

  async function register(fullName: string, email: string, password: string, role: UserRole = "customer") {
    if (!isFirebaseConfigured) throw new Error("Firebase is not configured yet.");
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: fullName });
    await createUserDoc(cred.user.uid, fullName, email, role);
  }

  async function loginWithGoogle() {
    if (!isFirebaseConfigured) throw new Error("Firebase is not configured yet.");
    const provider = new GoogleAuthProvider();
    const cred = await signInWithPopup(auth, provider);
    const snap = await getDoc(doc(db, "users", cred.user.uid));
    if (!snap.exists()) {
      await createUserDoc(cred.user.uid, cred.user.displayName ?? "GLAMGO User", cred.user.email ?? "");
    }
  }

  async function resetPassword(email: string) {
    if (!isFirebaseConfigured) throw new Error("Firebase is not configured yet.");
    await sendPasswordResetEmail(auth, email);
  }

  async function logout() {
    if (!isFirebaseConfigured) return;
    await signOut(auth);
  }

  return (
    <AuthContext.Provider
      value={{ firebaseUser, appUser, loading, login, register, loginWithGoogle, resetPassword, logout }}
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
