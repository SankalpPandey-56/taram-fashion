"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useStore } from "@/context/store-context";
import { cn } from "@/lib/utils";

export function ToastContainer() {
  const { toasts, dismissToast } = useStore();

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className={cn(
              "pointer-events-auto rounded-xl flex items-start gap-3 px-4 py-3.5 shadow-[var(--shadow-popover)] border",
              toast.tone === "error"
                ? "bg-crimson text-surface border-crimson"
                : "bg-slate text-surface border-surface/15"
            )}
          >
            {toast.tone === "success" ? (
              <CheckCircle2 className="size-4 text-emerald-300 shrink-0 mt-0.5" />
            ) : toast.tone === "error" ? (
              <AlertCircle className="size-4 text-surface shrink-0 mt-0.5" />
            ) : (
              <Info className="size-4 text-surface/80 shrink-0 mt-0.5" />
            )}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold tracking-[0.04em]">{toast.title}</p>
              {toast.description && (
                <p className="text-[11px] text-surface/80 mt-0.5 line-clamp-2">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-surface/70 hover:text-surface transition-colors p-0.5"
              aria-label="Dismiss notification"
            >
              <X className="size-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
