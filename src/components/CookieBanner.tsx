"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const STORAGE_KEY = "iii-cookie-consent";
const listeners = new Set<() => void>();
// Fallback for when storage is blocked: accepting still hides the banner for this page view.
let acceptedInMemory = false;

function hasAccepted() {
  if (acceptedInMemory) return true;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "accepted";
  } catch {
    return false;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function accept() {
  acceptedInMemory = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, "accepted");
  } catch {
    // Storage unavailable (private mode, blocked): the in-memory flag covers this view.
  }
  listeners.forEach((listener) => listener());
}

export default function CookieBanner() {
  // The server snapshot reports "accepted", so the banner is never in the HTML
  // and only appears once the client has checked storage: no flash, no mismatch.
  const accepted = useSyncExternalStore(subscribe, hasAccepted, () => true);

  if (accepted) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-[#EDEDED] p-6 shadow-2xl z-50 transform translate-y-0 transition-transform">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-[#6B6B6B] text-xs">
          <span className="font-semibold text-[#0E0E0E]">Uso de cookies:</span>{" "}
          Utilizamos cookies para garantizar una experiencia de navegación
          fluida. Al continuar, asumimos que acepta el uso de cookies.
        </div>
        <div className="flex gap-4">
          <Link
            href="/privacidad"
            className="self-center text-xs font-medium text-[#0E0E0E] hover:underline underline-offset-4"
          >
            Saber Más
          </Link>
          <button
            className="bg-white text-[#0E0E0E] border border-gray-200 text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-[#0E0E0E] hover:text-white hover:border-[#0E0E0E] transition-all shadow-sm"
            onClick={accept}
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}
