"use client";

import React from "react";
import type { Element } from "@/types/builder";

export function CardElement({ element }: { element: Element }) {
  const settings = element.settings || {};
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
      {settings.title && <h3 className="text-lg font-semibold mb-2">{settings.title}</h3>}
      {settings.content && <p className="text-gray-600 dark:text-gray-400">{settings.content}</p>}
    </div>
  );
}

export function PricingElement({ element }: { element: Element }) {
  const settings = element.settings || {};
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700 text-center">
      {settings.planName && <h3 className="text-xl font-bold mb-2">{settings.planName}</h3>}
      {settings.price && <div className="text-3xl font-bold text-blue-500 mb-4">{settings.price}</div>}
      {settings.features && (
        <ul className="text-left space-y-2">
          {(Array.isArray(settings.features) ? settings.features : []).map((f: string, i: number) => (
            <li key={i} className="flex items-center gap-2">
              <span className="text-green-500">✓</span> {f}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function CtaElement({ element }: { element: Element }) {
  const settings = element.settings || {};
  return (
    <div className="text-center py-8 px-4">
      {settings.title && <h2 className="text-2xl font-bold mb-4">{settings.title}</h2>}
      {settings.description && <p className="text-gray-600 dark:text-gray-400 mb-6">{settings.description}</p>}
      {settings.buttonText && (
        <button className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
          {settings.buttonText}
        </button>
      )}
    </div>
  );
}

export function NotificationElement({ element }: { element: Element }) {
  const settings = element.settings || {};
  const type = settings.type || "info";
  const colorMap: Record<string, string> = {
    info: "bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-300",
    success: "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300",
    warning: "bg-yellow-50 border-yellow-200 text-yellow-800 dark:bg-yellow-900/20 dark:border-yellow-800 dark:text-yellow-300",
    error: "bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300",
  };
  return (
    <div className={`border rounded-lg p-4 ${colorMap[type] || colorMap.info}`}>
      {settings.title && <h4 className="font-semibold mb-1">{settings.title}</h4>}
      {settings.content && <p>{settings.content}</p>}
    </div>
  );
}

export function FeatureElement({ element }: { element: Element }) {
  const settings = element.settings || {};
  return (
    <div className="text-center p-4">
      {settings.icon && <div className="text-4xl mb-3">{settings.icon}</div>}
      {settings.title && <h3 className="text-lg font-semibold mb-2">{settings.title}</h3>}
      {settings.description && <p className="text-gray-600 dark:text-gray-400">{settings.description}</p>}
    </div>
  );
}
