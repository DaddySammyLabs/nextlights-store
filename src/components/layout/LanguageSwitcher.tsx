"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { Check, ChevronDown, X } from "lucide-react";

import { AnimatePresence, motion } from "motion/react";

import { useApp } from "@/context/AppContext";
import type { Language } from "@/i18n";

const languages: {
  code: Language;
  label: string;
  native: string;
}[] = [
  {
    code: "ru",
    label: "Русский",
    native: "РУ",
  },
  {
    code: "uz",
    label: "O'zbekcha",
    native: "UZ",
  },
  {
    code: "en",
    label: "English",
    native: "EN",
  },
];

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useApp();

  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close on Escape and prevent background scrolling
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const selected = languages.find((item) => item.code === language);

  return (
    <>
      {/* Language button */}

      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={t.language.title}
        aria-haspopup="dialog"
        className="
          flex h-10 items-center gap-2
          rounded-xl border border-gray-200
          bg-white px-3 text-sm font-semibold
          text-gray-700 transition
          hover:border-violet-200
          hover:bg-violet-50
        "
      >
        {selected?.native}

        <ChevronDown size={15} />
      </button>

      {/* Modal Portal */}

      {mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                className="
                  fixed inset-0 z-[9999]
                  flex items-center justify-center
                  overflow-y-auto
                  bg-black/50
                  p-4
                  backdrop-blur-[5px]
                "
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onMouseDown={(event) => {
                  if (event.target === event.currentTarget) {
                    setIsOpen(false);
                  }
                }}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="language-title"
                  className="
                    relative my-auto
                    w-full max-w-[420px]
                    overflow-hidden
                    rounded-[24px]
                    border border-white/60
                    bg-white
                    p-6
                    shadow-[0_25px_80px_rgba(0,0,0,0.2)]
                    sm:p-8
                  "
                  initial={{
                    opacity: 0,
                    scale: 0.94,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.96,
                    y: 10,
                  }}
                  transition={{
                    duration: 0.22,
                    ease: "easeOut",
                  }}
                  onMouseDown={(event) => event.stopPropagation()}
                >
                  {/* Header */}

                  <div className="mb-7 flex items-start justify-between">
                    <div>
                      <h2
                        id="language-title"
                        className="
                          text-xl font-bold
                          tracking-tight text-gray-900
                        "
                      >
                        {t.language.title}
                      </h2>

                      <p className="mt-1.5 text-sm text-gray-500">
                        {t.language.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      aria-label="Close modal"
                      className="
                        flex h-9 w-9 items-center
                        justify-center rounded-full
                        bg-gray-100 text-gray-500
                        transition hover:bg-gray-200
                      "
                    >
                      <X size={19} />
                    </button>
                  </div>

                  {/* Languages */}

                  <div className="space-y-3">
                    {languages.map((item) => {
                      const active = language === item.code;

                      return (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => {
                            setLanguage(item.code);
                            setIsOpen(false);
                          }}
                          className={`
                            flex w-full items-center
                            justify-between
                            rounded-2xl border
                            p-4 text-left
                            transition-all duration-200
                            ${
                              active
                                ? "border-primary bg-violet-50"
                                : "border-gray-100 bg-white hover:border-violet-200 hover:bg-gray-50"
                            }
                          `}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`
                                flex h-10 w-10
                                items-center justify-center
                                rounded-xl text-sm
                                font-bold
                                ${
                                  active
                                    ? "bg-primary text-white"
                                    : "bg-gray-100 text-gray-500"
                                }
                              `}
                            >
                              {item.native}
                            </div>

                            <span
                              className={`
                                text-sm font-semibold
                                ${active ? "text-primary" : "text-gray-800"}
                              `}
                            >
                              {item.label}
                            </span>
                          </div>

                          {active && (
                            <Check size={20} className="text-primary" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Footer */}

                  <p className="mt-6 text-center text-xs text-gray-400">
                    Violet Marketplace
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
