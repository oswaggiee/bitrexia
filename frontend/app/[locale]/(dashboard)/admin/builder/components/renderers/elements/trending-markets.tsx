"use client";

import React from "react";
import type { Element } from "@/types/builder";

export function TrendingMarketsElement({ element }: { element: Element }) {
  const settings = element.settings || {};
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold mb-4">{settings.title || "Trending Markets"}</h3>
      <div className="text-gray-500 dark:text-gray-400 text-sm text-center py-4">
        Market data will appear here when connected
      </div>
    </div>
  );
}
