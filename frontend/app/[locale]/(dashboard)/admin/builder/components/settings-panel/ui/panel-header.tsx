"use client";

import React from "react";

interface PanelHeaderProps {
  title?: string;
  children?: React.ReactNode;
}

export default function PanelHeader({ title, children }: PanelHeaderProps) {
  return (
    <div className="flex items-center justify-between p-3 border-b border-gray-200 dark:border-gray-700">
      {title && <h3 className="text-sm font-semibold">{title}</h3>}
      {children}
    </div>
  );
}
