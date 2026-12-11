"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const NAV = ["Home", "Service", "API", "About Us", "Contact Us", "Blog"];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <motion.header
      initial={{ y: -88, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,box-shadow] duration-500 ${
        scrolled
          ? "bg-black/60 shadow-[0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl"
          : "bg-white/[0.04]"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between lg:h-[88px]">
        <a
          href="#"
          className="font-inter text-[22px] font-extrabold text-white lg:text-[24px]"
        >
          Inforisen
        </a>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item}
              href="#"
              onClick={() => setActive(item)}
              className="group relative text-[14px] leading-normal text-snow transition-colors hover:text-brand"
            >
              {item}
              <span
                className={`absolute -bottom-1.5 left-0 h-px bg-brand transition-all duration-300 ${
                  active === item ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 lg:gap-5">
          <a
            href="#"
            className="hidden items-center gap-1.5 text-[14px] font-semibold text-snow transition-colors hover:text-brand sm:flex"
          >
            <img src="/img/icons/lock.svg" alt="" width={16} height={16} />
            Sign Up
          </a>

          <button
            type="button"
            aria-label="Toggle theme"
            aria-pressed={dark}
            onClick={() => setDark((d) => !d)}
            className="relative h-8 w-15.5 shrink-0 overflow-hidden rounded-full bg-snow"
          >
            <img
              src="/img/header/toggle-bg.webp"
              alt=""
              className="absolute top-[-136%] left-0 h-[347%] w-full max-w-none rotate-180 -scale-y-100"
            />
            <motion.span
              className="absolute top-0.5 size-7"
              animate={{ left: dark ? 32 : 2 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
              <span className="absolute inset-[-17.12%_-34.25%_-51.37%_-34.25%]">
                <img
                  src="/img/header/toggle-knob.webp"
                  alt=""
                  className="block size-full max-w-none"
                />
              </span>
            </motion.span>
          </button>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="relative flex size-10 items-center justify-center rounded-lg border border-white/10 lg:hidden"
          >
            <span
              className={`absolute h-0.5 w-5 rounded bg-snow transition-transform duration-300 ${
                open ? "rotate-45" : "-translate-y-1.5"
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 rounded bg-snow transition-opacity duration-200 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 rounded bg-snow transition-transform duration-300 ${
                open ? "-rotate-45" : "translate-y-1.5"
              }`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100dvh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-black/95 backdrop-blur-xl lg:hidden"
          >
            <nav
              className="container-x flex flex-col gap-1 pt-6"
              aria-label="Mobile"
            >
              {NAV.map((item, i) => (
                <motion.a
                  key={item}
                  href="#"
                  onClick={() => {
                    setActive(item);
                    setOpen(false);
                  }}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className={`border-b border-white/5 py-4 font-display text-2xl ${
                    active === item ? "text-brand" : "text-snow"
                  }`}
                >
                  {item}
                </motion.a>
              ))}
              <motion.a
                href="#"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="btn-primary mt-8"
              >
                <img src="/img/icons/lock.svg" alt="" width={16} height={16} />
                Sign Up
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
