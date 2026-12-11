"use client";

import { motion } from "motion/react";

const SOCIAL = [
  "Facebook",
  "Instagram",
  "LinkedIn",
  "X (Twitter)",
  "Threads",
  "Telegram",
];

const COLS = [
  { title: "Quick Links", links: ["Home", "Services", "Sign Up"] },
  { title: "Help", links: ["API", "Payment Method", "Blog", "Tutorial Video"] },
  {
    title: "Our Services",
    links: [
      "Facebook SMM Panel",
      "Youtube SMM Channel",
      "TikTok SMM Channel",
      "X(Twitter) SMM Channel",
      "Telegram SMM Channel",
      "Spotify SMM Channel",
    ],
  },
  {
    title: "Service Area",
    links: [
      "SMM Panel BD",
      "SMM Panel UK",
      "SMM Panel India",
      "SMM Panel Indonesia",
      "SMM Panel Thailand",
      "SMM Panel Pakistan",
    ],
  },
];

const linkCls =
  "w-fit text-[16px] leading-[1.5] text-body transition-[color,transform] duration-300 hover:translate-x-1 hover:text-brand";

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden pt-20 lg:mt-37.5 lg:pt-30">
      <motion.img
        loading="lazy"
        src="/img/footer/flare.webp"
        alt=""
        aria-hidden
        style={{ x: "-50%" }}
        className="pointer-events-none absolute top-0 left-1/2 h-full w-[1920px] max-w-none origin-bottom object-cover"
      />

      <div className="container-x relative flex flex-col gap-12">
        {/* top row */}
        <div
          className="flex flex-col gap-8 pb-6 md:flex-row md:items-center md:justify-between"
          style={{
            borderBottom: "1px solid",
            borderImage:
              "linear-gradient(135deg, rgba(253,245,166,0.7), rgba(255,138,61,0.7)) 1",
          }}
        >
          <div className="flex max-w-120 flex-col gap-4">
            <a href="#" aria-label="Inforisen home">
              <img
                loading="lazy"
                src="/img/footer/logo.svg"
                alt="Inforisen"
                width={280}
                height={53}
                className="h-auto w-57.5 sm:w-70"
              />
            </a>
            <p className="text-[14px] leading-normal text-body">
              We are the World&apos;s best and cheapest wholesale SMM Panel
              services provider. All of our panels are cost-effective and
              genuine, with no bots or fake content.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-[18px] leading-6 text-brand">
              Follow Us On Social Media
            </p>
            <div className="flex gap-2">
              {SOCIAL.map((s, i) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="gborder relative flex size-10 items-center justify-center rounded-lg transition-transform duration-300 hover:-translate-y-1 hover:rotate-6"
                  style={{
                    ["--gb-fill" as string]:
                      "linear-gradient(#231f20, #231f20)",
                  }}
                >
                  <img
                    loading="lazy"
                    src={`/img/footer/social${i + 1}.webp`}
                    alt=""
                    width={20}
                    height={20}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* links */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:flex lg:justify-between lg:gap-8">
          <div className="col-span-2 flex flex-col gap-5 md:col-span-3 lg:w-63.5">
            <div className="flex flex-col gap-3">
              <p className="text-[18px] leading-normal font-semibold text-brand">
                Address
              </p>
              <p className="text-[16px] leading-normal text-body">
                Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-[18px] leading-normal font-semibold text-brand">
                Email
              </p>
              <a href="mailto:info@dummy.com" className={linkCls}>
                info@dummy.com
              </a>
            </div>
          </div>
          {COLS.map((c) => (
            <div key={c.title} className="flex flex-col gap-6">
              <p className="text-[18px] leading-normal font-semibold text-brand">
                {c.title}
              </p>
              <ul className="flex flex-col gap-3.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className={linkCls}>
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* copyright */}
        <div className="flex flex-col gap-3 text-[14px] leading-normal text-snow md:flex-row md:items-center md:justify-between">
          <p>
            © Copyright 2026 inforisen | Owned and Operated by IT ORM | Trade
            License (TRAD/CHTG/001212/2025)
          </p>
          <div className="flex gap-5">
            <a href="#" className="transition-colors hover:text-brand">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-brand">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>

      <div className="relative mt-16 h-47.5 sm:h-65 lg:mt-30 lg:h-91">
        <motion.img
          loading="lazy"
          src="/img/footer/big.svg"
          alt=""
          aria-hidden
          style={{ x: "-50%" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="absolute top-0 left-1/2 w-[86%] max-w-277.75"
        />
        <div className="absolute inset-x-0 bottom-0 flex h-[66%] flex-col">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 bg-white/4 shadow-[inset_0_4px_4px_rgba(255,255,255,0.16)] backdrop-blur-[6px]"
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
