import { createContext, useContext, useState, type ReactNode } from "react";

export interface User {
  name: string;
  email: string;
}

interface AuthValue {
  user: User | null;
  signIn: (email: string) => void;
  signOut: () => void;
}

const SESSION_KEY = "session";
const AuthContext = createContext<AuthValue | null>(null);

// Saved data is untrusted: check its shape before using it, like loadApplications does.
function loadUser(): User | null {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(SESSION_KEY) ?? "null");
    if (typeof parsed === "object" && parsed !== null) {
      const u = parsed as Record<string, unknown>;
      if (typeof u.name === "string" && typeof u.email === "string") {
        return { name: u.name, email: u.email };
      }
    }
  } catch {
    // broken JSON or blocked storage: treat as signed out
  }
  return null;
}

// "pranjal.k@example.com" -> "Pranjal"
function nameFromEmail(email: string): string {
  const first = (email.split("@")[0] ?? "").split(/[._-]/)[0] ?? "";
  return first ? first.charAt(0).toUpperCase() + first.slice(1) : "there";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(loadUser);

  // Side effects (storage writes) live in these event handlers, not in render.
  function signIn(email: string) {
    const next: User = { email, name: nameFromEmail(email) };
    localStorage.setItem(SESSION_KEY, JSON.stringify(next));
    setUser(next);
  }

  function signOut() {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }

  return <AuthContext value={{ user, signIn, signOut }}>{children}</AuthContext>;
}

export function useAuth(): AuthValue {
  const value = useContext(AuthContext);
  if (value === null) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
