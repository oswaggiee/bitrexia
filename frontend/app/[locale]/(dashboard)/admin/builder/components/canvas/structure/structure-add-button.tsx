"use client";

import React from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface StructureAddButtonProps {
  position?: "top" | "right" | "bottom" | "left" | "center";
  color?: "purple" | "blue" | "green" | "orange";
  onClick?: (e: React.MouseEvent) => void;
  isVisible?: boolean;
  size?: "sm" | "md" | "lg";
  label?: string;
}

const colorMap: Record<string, string> = {
  purple: "bg-purple-500 hover:bg-purple-600",
  blue: "bg-blue-500 hover:bg-blue-600",
  green: "bg-green-500 hover:bg-green-600",
  orange: "bg-orange-500 hover:bg-orange-600",
};

const positionMap: Record<string, string> = {
  top: "absolute -top-3 left-1/2 -translate-x-1/2",
  right: "absolute top-1/2 -right-3 -translate-y-1/2",
  bottom: "absolute -bottom-3 left-1/2 -translate-x-1/2",
  left: "absolute top-1/2 -left-3 -translate-y-1/2",
  center: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
};

export default function StructureAddButton({
  position = "bottom",
  color = "blue",
  onClick,
  isVisible = true,
  size = "sm",
  label,
}: StructureAddButtonProps) {
  if (!isVisible) return null;

  const sizeClasses = size === "sm" ? "w-5 h-5" : size === "md" ? "w-6 h-6" : "w-8 h-8";
  const iconSize = size === "sm" ? "w-3 h-3" : size === "md" ? "w-4 h-4" : "w-5 h-5";

  return (
    <button
      className={cn(
        positionMap[position],
        colorMap[color] || colorMap.blue,
        sizeClasses,
        "rounded-full flex items-center justify-center text-white z-30 shadow-sm transition-colors cursor-pointer"
      )}
      onClick={onClick}
      title={label || "Add"}
    >
      <Plus className={iconSize} />
    </button>
  );
}
