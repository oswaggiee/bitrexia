"use client";

import React from "react";
import type { Element } from "@/types/builder";

export function TestimonialElement({ element }: { element: Element }) {
  const settings = element.settings || {};
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
      {settings.quote && <p className="text-gray-600 dark:text-gray-400 italic mb-4">"{settings.quote}"</p>}
      <div className="flex items-center gap-3">
        {settings.avatar && (
          <img src={settings.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
        )}
        <div>
          {settings.name && <p className="font-semibold">{settings.name}</p>}
          {settings.role && <p className="text-sm text-gray-500">{settings.role}</p>}
        </div>
      </div>
    </div>
  );
}

export function StatsElement({ element }: { element: Element }) {
  const settings = element.settings || {};
  const stats = settings.stats || [];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {(Array.isArray(stats) ? stats : []).map((stat: any, i: number) => (
        <div key={i} className="text-center p-4">
          <div className="text-3xl font-bold text-blue-500">{stat.value || "0"}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">{stat.label || ""}</div>
        </div>
      ))}
    </div>
  );
}
