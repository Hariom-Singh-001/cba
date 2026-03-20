import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { type User } from "@shared/schema";
import { useToast } from "@/hooks/use-toast"; // Using your toast hook for errors

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (credentials: any) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  isLoginOpen: boolean;
  setIsLoginOpen: (open: boolean) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true); // New: Track if we are checking session
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const { toast } = useToast();

  // --- NEW: CHECK SESSION ON LOAD ---
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/user"); // Ask server: "Who is logged in?"
        if (res.ok) {
          const userData = await res.json();
          setUser(userData); // Restore the user!
        }
      } catch (error) {
        // Not logged in, that's fine
        console.log("No active session found");
      } finally {
        setIsLoading(false);
      }
    };
    fetchUser();
  }, []);

  const login = async (credentials: any) => {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Login failed");
    }

    const userData = await res.json();
    setUser(userData);
    setIsLoginOpen(false); // Close modal on success
  };

  const register = async (data: any) => {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Registration failed");
    }

    const userData = await res.json();
    setUser(userData);
    setIsLoginOpen(false); // Close modal on success
  };

  const logout = async () => {
    await fetch("/api/logout", { method: "POST" });
    setUser(null);
    toast({ title: "Logged out successfully" });
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, isLoginOpen, setIsLoginOpen }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}