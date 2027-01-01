import { createContext, useContext, useState, type ReactNode } from "react";
import { useAuth as useClerkAuth, useUser } from "@clerk/react";

export interface User {
  name: string;
  email: string;
}

interface AuthValue {
  user: User | null;
  isLoaded: boolean;
  isDemo: boolean;
  startDemo: () => void;
  signOut: () => void;
}

const DEMO_KEY = "jobtrack-demo";
const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { signOut: clerkSignOut } = useClerkAuth();
  const { user: clerkUser, isLoaded } = useUser();
  // sessionStorage keeps the demo open after a refresh, until the tab is closed
  const [demo, setDemo] = useState(() => sessionStorage.getItem(DEMO_KEY) === "1");
  const isDemo = demo && !clerkUser; // a real account always wins

  const email = clerkUser?.primaryEmailAddress?.emailAddress ?? "";

  // Derived on every render, so there is only one source of truth
  const user: User | null = clerkUser
    ? { name: clerkUser.firstName || email.split("@")[0] || "there", email }
    : isDemo
      ? { name: "Guest", email: "" }
      : null;

  function startDemo() {
    sessionStorage.setItem(DEMO_KEY, "1");
    setDemo(true);
  }

  function signOut() {
    sessionStorage.removeItem(DEMO_KEY);
    setDemo(false);
    if (clerkUser) void clerkSignOut();
  }

  return (
    <AuthContext value={{ user, isLoaded: isDemo || isLoaded, isDemo, startDemo, signOut }}>
      {children}
    </AuthContext>
  );
}

export function useAuth(): AuthValue {
  const value = useContext(AuthContext);
  if (value === null) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
