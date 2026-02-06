"use client";

import React from "react";
import type { Element } from "@/types/builder";
import { cn } from "@/lib/utils";

interface ElementProps {
  element: Element;
  comprehensiveStyle?: React.CSSProperties;
  comprehensiveClasses?: string[];
}

export function HeadingElement({ element, comprehensiveStyle, comprehensiveClasses }: ElementProps) {
  const settings = element.settings || {};
  const level = settings.level || "h2";
  const Tag = level as keyof JSX.IntrinsicElements;
  return (
    <Tag
      className={cn("font-bold", ...(comprehensiveClasses || []))}
      style={comprehensiveStyle}
      dangerouslySetInnerHTML={{ __html: settings.content || element.content || "" }}
    />
  );
}

export function TextElement({ element, comprehensiveStyle, comprehensiveClasses }: ElementProps) {
  const settings = element.settings || {};
  return (
    <div
      className={cn(...(comprehensiveClasses || []))}
      style={comprehensiveStyle}
      dangerouslySetInnerHTML={{ __html: settings.content || element.content || "" }}
    />
  );
}

export function ListElement({ element }: { element: Element }) {
  const settings = element.settings || {};
  const items = settings.items || [];
  const listType = settings.listType || "unordered";
  const Tag = listType === "ordered" ? "ol" : "ul";
  return (
    <Tag className={listType === "ordered" ? "list-decimal pl-5" : "list-disc pl-5"}>
      {items.map((item: string, i: number) => (
        <li key={i}>{item}</li>
      ))}
    </Tag>
  );
}

export function QuoteElement({ element }: { element: Element }) {
  const settings = element.settings || {};
  return (
    <blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-600 dark:text-gray-400">
      {settings.content || element.content || ""}
      {settings.author && <footer className="mt-2 text-sm">— {settings.author}</footer>}
    </blockquote>
  );
}

export function IconElementComponent({ element }: { element: Element }) {
  const settings = element.settings || {};
  return (
    <div className="flex items-center justify-center" style={{ fontSize: settings.size || 24 }}>
      <span>{settings.icon || "★"}</span>
    </div>
  );
}

export function LinkElement({ element, comprehensiveStyle, comprehensiveClasses }: ElementProps) {
  const settings = element.settings || {};
  return (
    <a
      href={settings.href || "#"}
      className={cn("text-blue-500 hover:underline", ...(comprehensiveClasses || []))}
      style={comprehensiveStyle}
      target={settings.target || "_self"}
      rel={settings.target === "_blank" ? "noopener noreferrer" : undefined}
    >
      {settings.content || element.content || "Link"}
    </a>
  );
}
