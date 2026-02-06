"use client";

import React from "react";
import type { Element } from "@/types/builder";

interface ButtonElementProps {
  element: Element;
  isEditMode?: boolean;
}

export function ButtonElement({ element, isEditMode }: ButtonElementProps) {
  const settings = element.settings || {};
  const variant = settings.variant || "primary";

  const baseClasses = "px-4 py-2 rounded font-medium transition-colors";
  const variantClasses: Record<string, string> = {
    primary: "bg-blue-500 text-white hover:bg-blue-600",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200",
    outline: "border border-blue-500 text-blue-500 hover:bg-blue-50",
    ghost: "text-blue-500 hover:bg-blue-50",
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant] || variantClasses.primary}`}
      onClick={isEditMode ? (e) => e.preventDefault() : undefined}
      style={{
        width: settings.fullWidth ? "100%" : undefined,
        borderRadius: settings.borderRadius ? `${settings.borderRadius}px` : undefined,
      }}
    >
      {settings.content || element.content || "Button"}
    </button>
  );
}
