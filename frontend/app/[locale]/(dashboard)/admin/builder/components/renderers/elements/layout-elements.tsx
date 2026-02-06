"use client";

import React from "react";
import type { Element } from "@/types/builder";

export function SpacerElement({ element }: { element: Element }) {
  const settings = element.settings || {};
  return <div style={{ height: settings.height || 40 }} />;
}

export function DividerElement({ element }: { element: Element }) {
  const settings = element.settings || {};
  return (
    <hr
      className="border-gray-200 dark:border-gray-700"
      style={{
        borderWidth: settings.thickness ? `${settings.thickness}px` : undefined,
        borderStyle: settings.style || "solid",
        borderColor: settings.color || undefined,
        margin: `${settings.marginY || 16}px 0`,
      }}
    />
  );
}

export function ContainerElement({ element }: { element: Element }) {
  const settings = element.settings || {};
  return (
    <div
      className="w-full"
      style={{
        maxWidth: settings.maxWidth || "100%",
        margin: "0 auto",
        padding: settings.padding ? `${settings.padding}px` : undefined,
      }}
    >
      {element.content || ""}
    </div>
  );
}

export function ColumnsElement({ element }: { element: Element }) {
  const settings = element.settings || {};
  const columns = settings.columns || 2;
  return (
    <div
      className="grid gap-4"
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
    >
      {Array.from({ length: columns }).map((_, i) => (
        <div key={i} className="min-h-[40px] border border-dashed border-gray-300 dark:border-gray-600 rounded p-2">
          Column {i + 1}
        </div>
      ))}
    </div>
  );
}
