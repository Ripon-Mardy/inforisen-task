"use client";

import { motion, type PanInfo } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";

const QUOTE =
  "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!";

const PEOPLE = [
  { name: "Emily", role: "Social Media Influencer", avatar: "avatar1" },
  { name: "Zin Min Khant", role: "Business Owner", avatar: "avatar1" },
  { name: "Emily", role: "Social Media Influencer", avatar: "avatar2" },
  { name: "Zin Min Khant", role: "Business Owner", avatar: "avatar3" },
  { name: "Emily", role: "Social Media Influencer", avatar: "avatar2" },
  { name: "Zin Min Khant", role: "Business Owner", avatar: "avatar3" },
];

const GAP = 30;

function Card({ p, active }: { p: (typeof PEOPLE)[number]; active: boolean }) {
  return (
    <div
      className={`flex w-[300px] shrink-0 flex-col gap-3 transition-opacity duration-500 sm:w-[420px] lg:w-[510px] ${
        active ? "opacity-100" : "opacity-30"
      }`}
    >
      <div className="flex flex-col">
        <div
          className="gborder relative overflow-hidden rounded-[20px] px-6 pt-8 pb-8 sm:px-10 sm:pt-12 sm:pb-10 lg:h-[257px]"
          style={{
            ["--gb-fill" as string]: "linear-gradient(180deg, #1a1a1a -30%, rgba(26,26,26,0) 81%)",
            ["--gb" as string]: "linear-gradient(135deg, #fdf5a6, rgba(255,138,61,0) 50%, #ff8a3d)",
          }}
        >
          <span
            aria-hidden
            className="absolute inset-0 bg-[url(/img/ui/noise.webp)] bg-[length:200px_200px] opacity-20 mix-blend-plus-lighter"
          />
          <div className="relative flex w-fit gap-1 rounded-[8px] bg-[#1a1a1a] px-2.5 py-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <img  loading="lazy" key={i} src="/img/icons/star.svg" alt="" width={16} height={16} />
            ))}
            <span className="sr-only">5 out of 5 stars</span>
          </div>
          <p className="relative mt-6 text-[14px] leading-[1.5] text-body">{QUOTE}</p>
        </div>
        <img  loading="lazy" src="/img/testimonial/tip.svg" alt="" aria-hidden width={38} height={23} className="ml-5 -mt-px" />
      </div>
      <div className="flex items-center gap-3.5 pl-2">
        <img           loading="lazy" src={`/img/testimonial/${p.avatar}.webp`}
          alt={p.name}
          width={70}
          height={70}
          className="size-[70px] rounded-full object-cover"
        />
        <div className="flex flex-col gap-2">
          <p className="text-[16px] leading-[1.5] font-semibold text-brand">{p.name}</p>
          <p className="text-[14px] leading-[1.5] text-body">{p.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [index, setIndex] = useState(1);
  const [cardW, setCardW] = useState(510);
  const [perView, setPerView] = useState(2);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const n = PEOPLE.length;
  const maxIndex = n - perView;

  useEffect(() => {
    const measure = () => {
      const first = trackRef.current?.firstElementChild as HTMLElement | null;
      if (first) setCardW(first.offsetWidth);
      setPerView(window.innerWidth >= 1100 ? 2 : 1);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const go = useCallback(
    (i: number) => setIndex(((i % (maxIndex + 1)) + (maxIndex + 1)) % (maxIndex + 1)),
    [maxIndex],
  );

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(index + 1), 4000);
    return () => clearInterval(t);
  }, [index, paused, go]);

  const pitch = cardW + GAP;
  // keep the active group centred in the viewport
  const offset = -(perView * cardW + (perView - 1) * GAP) / 2 - index * pitch;
  const pct = (index + perView) / n;

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(index + 1);
    else if (info.offset.x > 60) go(index - 1);
  };

  return (
    <section className="relative mt-20 lg:mt-[150px]">
      <div className="container-x">
        <SectionHeading
          tag="Testimonial"
          maxW="max-w-[885px]"
          title={
            <>
              Client feedback on our <br />
              <span className="text-brand">Cheap SMM Panel Services</span>
            </>
          }
        >
          Nothing speaks louder than the voices of satisfied customers. At inforisen, we pride ourselves on
          <br className="hidden md:block" /> the positive impacts we&apos;ve made on our clients.
        </SectionHeading>
      </div>

      <div
        className="relative mt-12 overflow-hidden lg:mt-[60px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        role="region"
        aria-roledescription="carousel"
        aria-label="Client testimonials"
      >
        <motion.div
          ref={trackRef}
          className="relative left-1/2 flex w-max cursor-grab active:cursor-grabbing"
          style={{ gap: GAP }}
          animate={{ x: offset }}
          transition={{ type: "spring", stiffness: 120, damping: 22 }}
          drag="x"
          dragConstraints={{ left: offset, right: offset }}
          dragElastic={0.2}
          onDragEnd={onDragEnd}
        >
          {PEOPLE.map((p, i) => (
            <Card key={i} p={p} active={i >= index && i < index + perView} />
          ))}
        </motion.div>
      </div>

      {/* progress bar */}
      <div className="container-x mt-[60px]">
        <div className="relative h-5">
          <div className="absolute inset-x-0 top-[5px] h-2.5 rounded-full bg-[#8c8c8c]/25" />
          <motion.div
            className="absolute top-1.5 left-0 h-2 rounded-full bg-[linear-gradient(90deg,#4bf2b7,#ff8a3d_42%,#fdf5a6_96%)]"
            animate={{ width: `${pct * 100}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
          />
          {Array.from({ length: n - 1 }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => go(Math.min(i + 1 - perView + 1, maxIndex))}
              className="absolute top-0 h-5 w-4 -translate-x-1/2"
              style={{ left: `${((i + 1) / n) * 100}%` }}
            >
              <span className="mx-auto block h-[18px] w-px bg-[#f1f1f1]" />
            </button>
          ))}
          <motion.span
            aria-hidden
            className="absolute top-0 size-5 -translate-x-1/2 rounded-full bg-black p-1 [background:linear-gradient(#000,#000)_padding-box,linear-gradient(135deg,#ff7700,#7f60f9)_border-box] [border:4px_solid_transparent]"
            animate={{ left: `${pct * 100}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
          />
        </div>
      </div>
    </section>
  );
}
