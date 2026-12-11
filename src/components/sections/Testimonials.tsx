"use client";

import Image from "next/image";

import { motion, type PanInfo } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/sections/SectionHeading";
import { Reveal } from "@/components/sections/motion";

/* ───────── Testimonials ───────── */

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
      className={`flex w-75 shrink-0 flex-col gap-3 transition-opacity duration-500 sm:w-105 md:w-85 lg:w-115 xl:w-127.5 ${
        active ? "opacity-100" : "opacity-30"
      }`}
    >
      <div className="flex flex-col">
        <div
          className="gborder relative overflow-hidden rounded-[20px] px-6 pt-8 pb-8 sm:px-8 sm:pt-10 sm:pb-9 md:px-7 md:pt-9 md:pb-8 lg:px-10 lg:pt-12 lg:pb-10 xl:min-h-64.25"
          style={{
            ["--gb-fill" as string]:
              "linear-gradient(180deg, #1a1a1a -30%, rgba(26,26,26,0) 81%)",
            ["--gb" as string]:
              "linear-gradient(135deg, #fdf5a6, rgba(255,138,61,0) 50%, #ff8a3d)",
          }}
        >
          <span
            aria-hidden
            className="absolute inset-0 bg-[url(/img/ui/noise.webp)] bg-size-[200px_200px] opacity-20 mix-blend-plus-lighter"
          />
          <div className="relative flex w-fit gap-1 rounded-lg bg-[#1a1a1a] px-2.5 py-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Image
                loading="lazy"
                key={i}
                src="/img/icons/star.svg"
                alt=""
                width={16}
                height={16}
              />
            ))}
            <span className="sr-only">5 out of 5 stars</span>
          </div>
          <p className="relative mt-6 text-[14px] leading-normal text-body">
            {QUOTE}
          </p>
        </div>
        <Image
          loading="lazy"
          src="/img/testimonial/tip.svg"
          alt=""
          aria-hidden
          width={38}
          height={23}
          className="ml-5 -mt-px"
        />
      </div>
      <div className="flex items-center gap-3.5 pl-2">
        <Image
          loading="lazy"
          src={`/img/testimonial/${p.avatar}.webp`}
          alt={p.name}
          width={70}
          height={70}
          className="size-14 rounded-full object-cover sm:size-16 md:size-17.5"
        />
        <div className="flex flex-col gap-2">
          <p className="text-[16px] leading-normal font-semibold text-brand">
            {p.name}
          </p>
          <p className="text-[14px] leading-normal text-body">{p.role}</p>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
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
      setPerView(window.innerWidth >= 768 ? 2 : 1);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const go = useCallback(
    (i: number) =>
      setIndex(((i % (maxIndex + 1)) + (maxIndex + 1)) % (maxIndex + 1)),
    [maxIndex],
  );

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(index + 1), 4000);
    return () => clearInterval(t);
  }, [index, paused, go]);

  const pitch = cardW + GAP;
  const offset = -(perView * cardW + (perView - 1) * GAP) / 2 - index * pitch;
  const pct = (index + perView) / n;

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(index + 1);
    else if (info.offset.x > 60) go(index - 1);
  };

  return (
    <section className="relative mt-20 sm:mt-24 md:mt-28 lg:mt-37.5">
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
          Nothing speaks louder than the voices of satisfied customers. At
          inforisen, we pride ourselves on
          <br className="hidden md:block" /> the positive impacts we&apos;ve
          made on our clients.
        </SectionHeading>
      </div>

      <div
        className="relative mt-10 overflow-hidden sm:mt-12 md:mt-14 lg:mt-15"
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
      <div className="container-x mt-8 sm:mt-10 md:mt-15">
        <div className="relative h-5">
          <div className="absolute inset-x-0 top-1.25 h-2.5 rounded-full bg-[#8c8c8c]/25" />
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
              <span className="mx-auto block h-4.5 w-px bg-[#f1f1f1]" />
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

/* ───────── Countries ───────── */

const CARDS = [
  {
    title: "Best SMM Panel in the USA",
    body: "YouTube dominates social media growth in the US market. covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.",
    side: "left",
    y: 377,
  },
  {
    title: "Best SMM Panel in India",
    body: "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
    side: "right",
    y: 561,
  },
  {
    title: "Best SMM Panel in Bangladesh",
    body: "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.",
    side: "left",
    y: 745,
  },
  {
    title: "Best SMM Panel in the UK",
    body: "Facebook remains the dominant platform for UK businesses and brands. provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.",
    side: "right",
    y: 929,
  },
] as const;

const FLAGS = [
  { src: "usa", label: "United States" },
  { src: "india", label: "India" },
  { src: "bd", label: "Bangladesh" },
  { src: "england", label: "United Kingdom" },
];

const DOT_Y = [115, 299, 483, 668];

export function Countries() {
  return (
    <section
      className="relative overflow-hidden py-16 sm:py-18 md:py-20 lg:pt-20 lg:pb-25"
      style={{
        background:
          "radial-gradient(farthest-corner at 100% 99%, rgba(255,138,61,0.3) 0%, rgba(0,0,0,0) 50%, rgba(255,138,61,0.3) 100%)",
      }}
    >
      <div className="container-x relative flex flex-col items-center">
        <SectionHeading
          tag="SMM Panel Provider"
          title={
            <>
              Best SMM Panel Provider{" "}
              <span className="text-brand">By Countries</span>
            </>
          }
        >
          The best SMM panel provider by country varies based on specific needs
          and preferences,
          <br className="hidden md:block" /> but several stand out in key
          regions
        </SectionHeading>

        {/* Timeline */}
        <div className="relative mt-10 w-full sm:mt-12 md:mt-16 2xl:mt-31.5 2xl:h-194.5">
          {/* connector (desktop) */}
          <motion.div
            className="absolute top-6.75 left-[31.5%] hidden h-202 w-[37%] 2xl:block"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            whileInView={{ clipPath: "inset(0 0 0% 0)" }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
          >
            <Image
              loading="lazy"
              src="/img/countries/connector.svg"
              alt=""
              aria-hidden
              width={518}
              height={808}
              className="size-full"
            />
            {DOT_Y.map((y, i) => (
              <span
                key={y}
                aria-hidden
                className="absolute left-1/2 size-6 -translate-x-1/2 animate-ping rounded-full bg-brand/60"
                style={{
                  top: y - 12,
                  animationDuration: "2.4s",
                  animationDelay: `${i * 0.5}s`,
                }}
              />
            ))}
          </motion.div>

          {/* vertical line (mobile/tablet) */}
          <div className="absolute top-0 bottom-0 left-2.75 w-1 rounded bg-[linear-gradient(#fdf5a6,#ff8a3d)] opacity-70 md:left-1/2 md:-translate-x-1/2 2xl:hidden" />

          <div className="flex flex-col gap-6 sm:gap-7 md:gap-8 2xl:block">
            {CARDS.map((c, i) => (
              <motion.article
                key={c.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                  delay: i * 0.06,
                }}
                className={`gborder relative ml-9 p-6 backdrop-blur-md transition-transform duration-500 hover:-translate-y-1 sm:ml-10 sm:p-8 md:ml-0 md:w-[calc(50%-32px)] md:p-7 lg:p-10 2xl:absolute 2xl:top-(--y) 2xl:ml-0 2xl:min-h-50.5 2xl:w-[42.64%] ${
                  c.side === "left"
                    ? "rounded-2xl md:self-start 2xl:left-0 2xl:rounded-l-none"
                    : "rounded-2xl md:self-end 2xl:right-0 2xl:rounded-r-none"
                }`}
                style={{
                  ["--gb-fill" as string]:
                    "linear-gradient(rgba(255,255,255,0.05), rgba(255,255,255,0.05))",
                  ["--gb" as string]:
                    "linear-gradient(135deg, rgba(253,245,166,0.7), rgba(255,138,61,0.7))",
                  ["--y" as string]: `${c.y - 377}px`,
                }}
                data-side={c.side}
              >
                <span
                  aria-hidden
                  className={`absolute top-8 -left-7.75 size-4 sm:-left-8.75 rounded-full border-4 border-black bg-brand 2xl:hidden ${
                    c.side === "left"
                      ? "md:left-auto md:-right-10"
                      : "md:-left-10"
                  }`}
                />
                <div className="flex max-w-123.5 flex-col gap-2">
                  <h3 className="text-[20px] leading-normal font-semibold text-brand">
                    {c.title}
                  </h3>
                  <p className="text-[14px] leading-normal text-body">
                    {c.body}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <Reveal className="relative mt-10 w-full max-w-222 sm:mt-12 2xl:mt-20">
          <div className="flex flex-col items-center gap-4 rounded-2xl bg-white/5 p-6 text-center backdrop-blur-md sm:p-8">
            <p className="text-[14px] leading-normal font-medium text-snow">
              These providers excel in their respective countries by offering
              tailored solutions, understanding local dynamics, and delivering{" "}
              <br className="hidden lg:block" />
              results that meet the unique needs of businesses and individuals
              in the{" "}
              <span className="text-brand">
                UK, USA, India, and Bangladesh.
              </span>
            </p>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
              {FLAGS.map((f, i) => (
                <motion.img
                  loading="lazy"
                  key={f.src}
                  src={`/img/countries/${f.src}.webp`}
                  alt={f.label}
                  title={f.label}
                  width={100}
                  height={58}
                  className="h-10 w-17 rounded-sm object-cover sm:h-14.5 sm:w-25"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
                  whileHover={{ scale: 1.04 }}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
