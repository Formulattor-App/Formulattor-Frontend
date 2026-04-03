// src/context/DemoContext.tsx
"use client";
import { createContext, useContext, useState, ReactNode } from "react";

interface DemoContextType {
  isReg: boolean;
  contextEmail: string;
  setIsReg: (value: boolean) => void;
  setContextEmail: (value: string) => void;
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export const DemoProvider = ({ children }: { children: ReactNode }) => {
  const [isReg, setIsReg] = useState(false);
  const [contextEmail, setContextEmail] = useState("");

  return (
    <DemoContext.Provider value={{ isReg, setIsReg, contextEmail, setContextEmail }}>
      {children}
    </DemoContext.Provider>
  );
};

export const useDemo = () => {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo deve ser usado dentro de DemoProvider");
  return ctx;
};
