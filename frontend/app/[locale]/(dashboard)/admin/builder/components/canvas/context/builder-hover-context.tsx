"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export type HoverableElementType = "section" | "row" | "column" | "element";

interface BuilderHoverContextValue {
  isHovered: (type: HoverableElementType, id: string) => boolean;
  setHoveredElement: (type: HoverableElementType, id: string) => void;
  clearHover: () => void;
}

const BuilderHoverContext = createContext<BuilderHoverContextValue | null>(null);

export function BuilderHoverProvider({ children }: { children: ReactNode }) {
  const [hoveredItem, setHoveredItem] = useState<{
    type: HoverableElementType;
    id: string;
  } | null>(null);

  const isHovered = useCallback(
    (type: HoverableElementType, id: string) => {
      return hoveredItem?.type === type && hoveredItem?.id === id;
    },
    [hoveredItem]
  );

  const setHoveredElement = useCallback(
    (type: HoverableElementType, id: string) => {
      setHoveredItem({ type, id });
    },
    []
  );

  const clearHover = useCallback(() => {
    setHoveredItem(null);
  }, []);

  return (
    <BuilderHoverContext.Provider
      value={{ isHovered, setHoveredElement, clearHover }}
    >
      {children}
    </BuilderHoverContext.Provider>
  );
}

export function useBuilderHover(): BuilderHoverContextValue {
  const context = useContext(BuilderHoverContext);
  if (!context) {
    // Return a no-op implementation when used outside the provider
    return {
      isHovered: () => false,
      setHoveredElement: () => {},
      clearHover: () => {},
    };
  }
  return context;
}
