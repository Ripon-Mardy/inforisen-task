"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";

export type QA = { q: string; a: string };

export default function Accordion({
  items,
  initial = 0,
}: {
  items: QA[];
  initial?: number;
}) {
  const [open, setOpen] = useState<number | null>(initial);
  const base = useId();

  return (
    <div className="flex w-full flex-col">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <motion.div
            key={it.q}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
              delay: i * 0.04,
            }}
            className="relative"
          >
            <motion.div
              className="absolute inset-0 rounded-2xl border border-[#8c8c8c] bg-[linear-gradient(135deg,#ff8a3d,#c63508)]"
              initial={false}
              animate={{ opacity: isOpen ? 1 : 0, scale: isOpen ? 1 : 0.98 }}
              transition={{ duration: 0.35 }}
              aria-hidden
            />
            <div
              className={`relative transition-[border-color] duration-300 ${
                isOpen ? "border-b border-transparent" : "border-b border-line"
              }`}
            >
              <button
                type="button"
                id={`${base}-h${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-p${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`group flex w-full items-start justify-between gap-5 px-5 pt-6 text-left transition-[padding] duration-300 sm:px-8 ${isOpen ? "pb-3" : "pb-6"}`}
              >
                <span
                  className={`text-[17px] leading-normal font-semibold text-snow transition-colors sm:text-[20px] ${
                    isOpen ? "" : "group-hover:text-brand"
                  }`}
                >
                  {it.q}
                </span>
                <span
                  className={`relative mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg transition-[background,transform] duration-300 ${
                    isOpen
                      ? "rotate-180 bg-snow"
                      : "bg-brand group-hover:scale-110"
                  }`}
                >
                  <img
                    loading="lazy"
                    src={
                      isOpen ? "/img/icons/minus.svg" : "/img/icons/plus.svg"
                    }
                    alt=""
                    width={16}
                    height={16}
                  />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`${base}-p${i}`}
                    role="region"
                    aria-labelledby={`${base}-h${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-6 text-[14px] leading-normal font-medium text-snow sm:pr-23 sm:pl-8">
                      {it.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
