"use client";

import React from "react";
import type { Element } from "@/types/builder";

export function renderElement(element: Element): React.ReactNode {
  if (!element || !element.type) return null;

  const settings = element.settings || {};
  const content = settings.content || element.content || "";

  switch (element.type) {
    case "heading": {
      const Tag = (settings.level || "h2") as keyof JSX.IntrinsicElements;
      return <Tag className="font-bold" dangerouslySetInnerHTML={{ __html: content }} />;
    }
    case "text":
      return <div dangerouslySetInnerHTML={{ __html: content }} />;
    case "button":
      return (
        <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">
          {content || "Button"}
        </button>
      );
    case "image":
      return settings.src ? (
        <img src={settings.src} alt={settings.alt || ""} className="max-w-full h-auto" />
      ) : (
        <div className="bg-gray-200 dark:bg-gray-700 p-8 text-center text-gray-400">Image</div>
      );
    case "divider":
      return <hr className="border-gray-200 dark:border-gray-700 my-4" />;
    case "spacer":
      return <div style={{ height: settings.height || 40 }} />;
    default:
      return <div>{content}</div>;
  }
}
