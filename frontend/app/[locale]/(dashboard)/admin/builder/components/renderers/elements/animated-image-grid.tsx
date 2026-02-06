"use client";

import React from "react";
import type { Element } from "@/types/builder";

export function AnimatedImageGridElement({ element }: { element: Element }) {
  const settings = element.settings || {};
  const images = settings.images || [];
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
      {images.length > 0 ? (
        images.map((img: any, i: number) => (
          <div key={i} className="overflow-hidden rounded-lg">
            <img
              src={typeof img === "string" ? img : img.src}
              alt={typeof img === "string" ? "" : img.alt || ""}
              className="w-full h-auto object-cover transition-transform hover:scale-105"
            />
          </div>
        ))
      ) : (
        <div className="col-span-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center p-8 text-gray-400 rounded-lg">
          Animated Image Grid
        </div>
      )}
    </div>
  );
}
