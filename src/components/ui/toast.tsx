"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useStore } from "@/context/store-context";
import { cn } from "@/lib/utils";

export function ToastContainer() {
  const { toasts, dismissToast } = useStore();

  return (
    <div aria-live="polite" className="taram-toast-stack">
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "taram-toast",
              toast.tone === "error" && "taram-toast--error"
            )}
          >
            {toast.tone === "success" ? (
              <CheckCircle2 className="taram-icon-md" />
            ) : toast.tone === "error" ? (
              <AlertCircle className="taram-icon-md" />
            ) : (
              <Info className="taram-icon-md" />
            )}
            <div className="taram-toast-body">
              <p className="taram-toast-title">{toast.title}</p>
              {toast.description && (
                <p className="taram-toast-desc">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="taram-toast-dismiss"
              aria-label="Dismiss notification"
            >
              <X className="taram-icon-sm" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
