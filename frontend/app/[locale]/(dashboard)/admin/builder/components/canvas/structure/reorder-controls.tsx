"use client";

import React from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReorderControlsProps {
  onMoveUp: () => void;
  onMoveDown: () => void;
  isFirst?: boolean;
  isLast?: boolean;
  color?: "purple" | "blue" | "green" | "orange";
}

const hoverColorMap: Record<string, string> = {
  purple: "hover:bg-purple-700",
  blue: "hover:bg-blue-700",
  green: "hover:bg-green-700",
  orange: "hover:bg-orange-700",
};

export default function ReorderControls({
  onMoveUp,
  onMoveDown,
  isFirst = false,
  isLast = false,
  color = "blue",
}: ReorderControlsProps) {
  const hoverClass = hoverColorMap[color] || hoverColorMap.blue;

  return (
    <>
      {!isFirst && (
        <button
          className={cn("p-1", hoverClass)}
          onClick={(e) => {
            e.stopPropagation();
            onMoveUp();
          }}
          title="Move up"
        >
          <ChevronUp className="h-3 w-3" />
        </button>
      )}
      {!isLast && (
        <button
          className={cn("p-1", hoverClass)}
          onClick={(e) => {
            e.stopPropagation();
            onMoveDown();
          }}
          title="Move down"
        >
          <ChevronDown className="h-3 w-3" />
        </button>
      )}
    </>
  );
}
