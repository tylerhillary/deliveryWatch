"use client";

import { createContext, useState } from "react";
import { sessionUser } from "@/lib/mock-data";
import { User } from "@/types";

interface SessionContextValue {
  currentUser: User;
  activeHub: string;
  setActiveHub: (hub: string) => void;
}

export const SessionContext = createContext<SessionContextValue | null>(null);

interface SessionProviderProps {
  children: React.ReactNode;
}

export function SessionProvider({ children }: SessionProviderProps) {
  const [activeHub, setActiveHub] = useState(sessionUser.hub);

  return (
    <SessionContext.Provider
      value={{
        currentUser: sessionUser,
        activeHub,
        setActiveHub,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}
