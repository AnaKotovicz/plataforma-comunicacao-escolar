"use client";

import React, { createContext, useContext, useState } from "react";

export type Role = "ALUNO" | "PROFESSOR" | "PAI";
export type UserRole = Role;

interface RoleContextType {
  role: Role | null;
  isAuthenticated: boolean;
  isMobileMenuOpen: boolean;
  login: (role: Role) => void;
  logout: () => void;
  setRole: (role: Role | null) => void;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<Role | null>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = sessionStorage.getItem("riseup_role") as Role | null;
        if (saved && (saved === "ALUNO" || saved === "PROFESSOR" || saved === "PAI")) {
          return saved;
        }
      } catch {
        // Ignora erro em ambientes restritos
      }
    }
    return null;
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      try {
        return sessionStorage.getItem("riseup_auth") === "true";
      } catch {
        // Ignora erro em ambientes restritos
      }
    }
    return false;
  });

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const login = (selectedRole: Role) => {
    setRoleState(selectedRole);
    setIsAuthenticated(true);
    try {
      sessionStorage.setItem("riseup_role", selectedRole);
      sessionStorage.setItem("riseup_auth", "true");
    } catch {
      // Ignora erro em ambientes restritos
    }
  };

  const logout = () => {
    setRoleState(null);
    setIsAuthenticated(false);
    setIsMobileMenuOpen(false);
    try {
      sessionStorage.removeItem("riseup_role");
      sessionStorage.removeItem("riseup_auth");
    } catch {
      // Ignora erro em ambientes restritos
    }
  };

  const setRole = (newRole: Role | null) => {
    if (newRole) {
      login(newRole);
    } else {
      logout();
    }
  };

  return (
    <RoleContext.Provider
      value={{
        role,
        isAuthenticated,
        isMobileMenuOpen,
        login,
        logout,
        setRole,
        toggleMobileMenu,
        closeMobileMenu,
      }}
    >
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error("useRole deve ser usado dentro de um RoleProvider");
  }
  return context;
}
