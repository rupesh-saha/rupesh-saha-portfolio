"use client";

import { useState, useEffect, ReactNode } from "react";

interface ObfuscatedContactProps {
  type: "phone" | "whatsapp";
  className?: string;
  children?: ReactNode;
  showText?: boolean;
}

export function ObfuscatedContact({ type, className, children, showText }: ObfuscatedContactProps) {
  const [mounted, setMounted] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Reconstruct data to avoid static HTML scraping
  const p = ["+", "8", "8", "0", " ", "1", "8", "4", " ", "3", "2", "2", " ", "9", "3", "2", "8"].join("");
  const w = ["8", "8", "0", "1", "8", "4", "3", "2", "2", "9", "3", "2", "8"].join("");

  const href = type === "phone" ? `tel:${p}` : `https://wa.me/${w}`;
  const displayValue = type === "phone" ? p : "WhatsApp Me";

  // SSR state: return a non-clickable span or button if it's meant to be revealed
  if (!mounted) {
    if (showText) {
      return (
        <button 
          className={className} 
          type="button"
        >
          Reveal {type === "phone" ? "Phone" : "WhatsApp"}
        </button>
      );
    }
    return <span className={className}>{children}</span>;
  }

  if (showText && !revealed) {
    return (
      <button 
        onClick={() => setRevealed(true)}
        className={className}
        type="button"
      >
        Reveal {type === "phone" ? "Phone" : "WhatsApp"}
      </button>
    );
  }

  return (
    <a 
      href={href} 
      className={className} 
      target={type === "whatsapp" ? "_blank" : undefined} 
      rel={type === "whatsapp" ? "noopener noreferrer" : undefined}
    >
      {showText ? displayValue : children}
    </a>
  );
}
