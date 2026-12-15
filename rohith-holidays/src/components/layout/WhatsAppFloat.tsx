"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSettings } from "@/hooks/useSettings";
import { cn } from "@/lib/utils";

export function WhatsAppFloat() {
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(true);
  const { settings } = useSettings();

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 200) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const message = encodeURIComponent("Hi! I'm interested in your trips. Could you tell me more?");
    const url = `https://wa.me/${settings.whatsapp_number.replace(/\D/g, "")}?text=${message}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-[calc(env(safe-area-inset-bottom)+1rem)] right-4 z-50 sm:bottom-6 sm:right-6" role="region" aria-label="WhatsApp contact">
      <motion.button
        onClick={handleClick}
        className={cn(
          "fixed bottom-[calc(env(safe-area-inset-bottom)+1rem)] right-4 z-50 flex h-14 w-14 items-center justify-center rounded-2xl sm:bottom-6 sm:right-6",
          "bg-green-500 text-white shadow-float",
          "hover:bg-green-600 hover:scale-105",
          "focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2",
          "transition-all duration-300"
        )}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Chat with us on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" aria-hidden="true" />
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
          1
        </span>
      </motion.button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            className="absolute bottom-18 right-0 w-72 bg-white rounded-2xl shadow-float border border-neutral-100 p-4"
            role="dialog"
            aria-label="WhatsApp quick actions"
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-neutral-900">Chat on WhatsApp</h4>
              <button
                onClick={() => setExpanded(false)}
                className="p-1 rounded-lg text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-body-sm text-neutral-600 mb-4">
              Click below to start a conversation. We typically reply within a few minutes.
            </p>
            <button
              onClick={handleClick}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Start Chat
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
