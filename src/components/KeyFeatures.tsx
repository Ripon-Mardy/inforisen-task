"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion";

const FEATURES = [
  {
    title: "API Integration",
    icon: { src: "api", w: 80, h: 80 },
    body: "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
  },
  {
    title: "Mass Order",
    icon: { src: "mass", w: 70, h: 70 },
    body: "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.",
  },
  {
    title: "Drip Feed System",
    icon: { src: "drip", w: 80, h: 71 },
    body: "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
  },
];

export default function KeyFeatures() {
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setScrollable(max > 4);
      setProgress(max > 0 ? el.scrollLeft / max : 0);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 31), behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden py-16 lg:pt-[79px] lg:pb-[169px]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute top-[314px] left-[-300px] size-[600px] rounded-full bg-brand opacity-15 blur-[200px]" />
        <div className="absolute top-0 right-[-300px] size-[600px] rounded-full bg-brand opacity-15 blur-[200px]" />
      </div>

      <div className="container-x relative flex flex-col items-center gap-12 lg:gap-[60px]">
        <SectionHeading
          tag="Key Features"
          title={
            <>
              Key Features of <span className="text-brand">Our SMM Panel</span>
            </>
          }
        >
          From API integration to drip-feed control, every feature in our SMM panel is built to give
          <br className="hidden md:block" /> resellers, creators, and agencies full control over how their orders run.
        </SectionHeading>

        <div
          ref={track}
          className="-mx-5 flex w-[calc(100%+40px)] snap-x snap-mandatory gap-[31px] overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:w-full lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {FEATURES.map((f, i) => (
            <motion.article
              data-card
              key={f.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="group relative w-[85%] max-w-[446px] shrink-0 snap-center rounded-[20px] border-4 border-line bg-ink p-8 shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition-[border-color,box-shadow] duration-300 hover:border-brand/80 hover:shadow-[0_24px_60px_-20px_rgba(255,138,61,0.45)] sm:w-[60%] lg:w-auto lg:flex-1"
            >
              <div className="flex flex-col gap-8">
                <div className="relative flex size-20 items-center justify-center overflow-hidden rounded-[16px] border-4 border-line bg-ink shadow-[inset_16px_12px_9px_2px_rgba(255,255,255,0.1)]">
                  <img                     loading="lazy" src={`/img/features/${f.icon.src}.webp`}
                    alt=""
                    width={f.icon.w}
                    height={f.icon.h}
                    className="max-w-none transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                    style={{ width: f.icon.w, height: f.icon.h }}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-[20px] leading-[1.5] font-semibold text-brand">{f.title}</h3>
                  <p className="text-[14px] leading-[1.5] font-medium text-body">{f.body}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <Reveal className="flex items-center gap-6" y={10}>
          <button
            type="button"
            aria-label="Previous feature"
            onClick={() => go(-1)}
            className="flex size-[14px] items-center justify-center transition-transform hover:-translate-x-0.5 disabled:opacity-40"
            disabled={scrollable && progress <= 0.01}
          >
            <img  loading="lazy" src="/img/icons/chev-left.svg" alt="" width={14} height={14} />
          </button>
          <div className="relative h-1 w-[30px] overflow-hidden rounded-full bg-brand/25">
            <motion.span
              className="absolute inset-y-0 left-0 rounded-full bg-brand"
              animate={{ width: scrollable ? `${Math.max(progress, 0.15) * 100}%` : "100%" }}
            />
          </div>
          <button
            type="button"
            aria-label="Next feature"
            onClick={() => go(1)}
            className="flex size-[14px] items-center justify-center transition-transform hover:translate-x-0.5 disabled:opacity-40"
            disabled={scrollable && progress >= 0.99}
          >
            <img  loading="lazy" src="/img/icons/chev-right.svg" alt="" width={14} height={14} />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
