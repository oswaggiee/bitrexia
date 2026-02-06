"use client";

import React from "react";
import type { Element } from "@/types/builder";

export function ImageElementComponent({ element }: { element: Element }) {
  const settings = element.settings || {};
  return (
    <div className="relative">
      {settings.src ? (
        <img
          src={settings.src}
          alt={settings.alt || ""}
          className="max-w-full h-auto"
          style={{
            width: settings.width || "100%",
            height: settings.height || "auto",
            objectFit: (settings.objectFit as any) || "cover",
            borderRadius: settings.borderRadius ? `${settings.borderRadius}px` : undefined,
          }}
        />
      ) : (
        <div className="bg-gray-200 dark:bg-gray-700 flex items-center justify-center p-8 text-gray-400">
          Image placeholder
        </div>
      )}
    </div>
  );
}

export function GalleryElementComponent({ element }: { element: Element }) {
  const settings = element.settings || {};
  const images = settings.images || [];
  const columns = settings.columns || 3;
  return (
    <div
      className="grid gap-2"
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
    >
      {images.length > 0 ? (
        images.map((img: any, i: number) => (
          <img
            key={i}
            src={typeof img === "string" ? img : img.src}
            alt={typeof img === "string" ? "" : img.alt || ""}
            className="w-full h-auto object-cover rounded"
          />
        ))
      ) : (
        <div className="col-span-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center p-8 text-gray-400">
          Gallery placeholder
        </div>
      )}
    </div>
  );
}
