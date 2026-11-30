"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

const UICtx = createContext(null);

export function UIProvider({ children }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const openSearch = useCallback(() => {
    setMenuOpen(false);
    setSearchOpen(true);
  }, []);

  // ⌘K / Ctrl+K / "/" opens search anywhere
  useEffect(() => {
    const onKey = (e) => {
      const typing = /input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable;
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openSearch]);

  return (
    <UICtx.Provider value={{ searchOpen, setSearchOpen, openSearch, menuOpen, setMenuOpen }}>
      {children}
    </UICtx.Provider>
  );
}

export const useUI = () => useContext(UICtx);
