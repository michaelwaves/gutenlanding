"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem("cookies-consent");
    if (!dismissed) setVisible(true);
  }, []);

  function dismiss(level: string) {
    localStorage.setItem("cookies-consent", level);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 z-50 w-full border-t border-stone-200 bg-white/95 px-6 py-4 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center gap-4">
        <p className="flex-1 text-sm text-stone-500">
          We use cookies to improve your experience.{" "}
          <Link href="/privacy" className="text-brown underline">
            Privacy Policy
          </Link>
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => dismiss("required")}
            className="rounded-full border border-stone-300 px-4 py-2 text-sm text-stone-600 transition-colors hover:border-brown hover:text-brown"
          >
            Required only
          </button>
          <button
            onClick={() => dismiss("all")}
            className="rounded-full bg-brown px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brown-light"
          >
            Accept all
          </button>
          <button
            onClick={() => dismiss("dismissed")}
            aria-label="Close"
            className="ml-1 p-1 text-stone-400 transition-colors hover:text-stone-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
