import { createContext, useContext, type ReactNode } from "react";
import { useAuth as useClerkAuth, useUser } from "@clerk/react";

export interface User {
  name: string;
  email: string;
}

interface AuthValue {
  user: User | null;
  isLoaded: boolean;
  signOut: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { signOut } = useClerkAuth();
  const { user: clerkUser, isLoaded } = useUser();

  const email = clerkUser?.primaryEmailAddress?.emailAddress ?? "";

  // Derived from Clerk on every render, so there is only one source of truth
  const user: User | null = clerkUser
    ? {
        name: clerkUser.firstName || email.split("@")[0] || "there",
        email,
      }
    : null;

  return (
    <AuthContext value={{ user, isLoaded, signOut: () => void signOut() }}>{children}</AuthContext>
  );
}

export function useAuth(): AuthValue {
  const value = useContext(AuthContext);
  if (value === null) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
