"use client";

import { motion } from "motion/react";
import Accordion, { type QA } from "@/components/sections/Accordion";
import Arrow from "@/components/sections/Arrow";
import SectionHeading from "@/components/sections/SectionHeading";
import { Reveal } from "@/components/sections/motion";

/* ───────── Faq ───────── */

const FAQS: QA[] = [
  {
    q: "What is an SMM panel?",
    a: "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.",
  },
  {
    q: "Is my account safe? Do you need my password?",
    a: "Yes, your account is safe. We never ask for your password or bank details — every service only needs a public link or username. All payments run through verified gateways like Pay Station and EPS.",
  },
  {
    q: "How fast does delivery start?",
    a: "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, and you can track live progress from your dashboard.",
  },
  {
    q: "Do you offer refills?",
    a: "Yes. Services marked with refill are covered for the stated period. If counts drop, request a refill from your order history in one click.",
  },
  {
    q: "Can I get a refund?",
    a: "Every order is covered. If an order fails, delivers partially, or runs into a payment issue, the amount is credited back to your panel balance within 12 hours.",
  },
  {
    q: "What is drip feed delivery?",
    a: "Drip feed splits a large order into smaller batches delivered over time, so growth looks natural and avoids sudden spikes. Larger orders use it by default.",
  },
  {
    q: "What is the minimum order?",
    a: "Services start at just $0.01 with a minimum order of 100 units, so you can test any service without overspending.",
  },
];

export function Faq() {
  return (
    <section className="relative overflow-hidden py-16 lg:pt-20 lg:pb-41.75">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 rotate-180 bg-[url(/img/faq/bg.webp)] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/85" />
      </div>

      <div className="container-x relative flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
        <div className="flex flex-col items-center gap-8 lg:w-130 lg:items-start">
          <SectionHeading
            align="left"
            maxW="max-w-[520px]"
            tag="Frequently Asked Question"
            title={
              <span className="capitalize">
                <span className="text-brand">Most asked questions</span>{" "}
                <br className="hidden lg:block" />
                on our SMM Panel
              </span>
            }
          >
            <p className="lg:max-w-70">
              See our replies to some of the most asked questions about SMM
              panels.
            </p>
          </SectionHeading>
          <Reveal delay={0.1}>
            <a href="#" className="btn-primary group">
              Contact Us
              <Arrow />
            </a>
          </Reveal>
        </div>

        <div className="w-full lg:max-w-171.25">
          <Accordion items={FAQS} />
        </div>
      </div>
    </section>
  );
}

/* ───────── Blogs ───────── */

const POSTS = [
  {
    img: "1",
    tag: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title: "What is SMM Panel? Why SMM Panels are important in 2024?",
    excerpt:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...",
  },
  {
    img: "2",
    tag: "Marketing",
    date: "Sunday, 08 Mar 2026",
    title:
      "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from",
    excerpt:
      "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments,...",
  },
  {
    img: "3",
    tag: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title:
      "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    excerpt:
      "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...",
  },
];

export function Blogs() {
  return (
    <section className="relative mt-20 lg:mt-37.5">
      <div className="container-x flex flex-col items-center gap-12 lg:gap-15">
        <SectionHeading
          tag="Our Blogs"
          maxW="max-w-[619px]"
          title={
            <>
              Recently Posted <span className="text-brand">Blog</span>
            </>
          }
        >
          This section addresses frequently asked questions to help you better
          understand our services, timelines, and how we deliver consistent,
          high-quality results.
        </SectionHeading>

        <div className="grid w-full grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-7.75">
          {POSTS.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.06,
              }}
              className="group flex flex-col gap-6"
            >
              <a
                href="#"
                className="gborder relative block aspect-446/326 overflow-hidden rounded-[20px]"
                style={{
                  ["--gb-fill" as string]: "linear-gradient(#09090b, #09090b)",
                  ["--gb" as string]:
                    "linear-gradient(135deg, rgba(253,245,166,0.4), rgba(184,135,70,0.4))",
                }}
              >
                <img
                  loading="lazy"
                  src={`/img/blog/${p.img}.webp`}
                  alt=""
                  className="absolute top-[-4.3%] left-0 h-[104.3%] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute right-6 bottom-6 rounded-full bg-snow px-3 py-1 text-[12px] leading-normal font-medium text-brand">
                  {p.tag}
                </span>
              </a>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <p className="text-[14px] leading-4.5 font-medium text-brand">
                    {p.date}
                  </p>
                  <h3 className="text-[20px] leading-normal font-semibold text-snow transition-colors group-hover:text-brand">
                    <a href="#">{p.title}</a>
                  </h3>
                  <p className="text-[14px] leading-normal text-body">
                    {p.excerpt}
                  </p>
                </div>
                <a
                  href="#"
                  className="group/rm flex w-fit items-center gap-2 text-[16px] font-semibold text-brand"
                >
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-size-[0%_1px] bg-bottom-left bg-no-repeat transition-[background-size] duration-300 group-hover/rm:bg-[length:100%_1px]">
                    Read More
                  </span>
                  <span className="transition-transform duration-300 group-hover/rm:translate-x-1 group-hover/rm:-translate-y-1">
                    <Arrow orange />
                  </span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <Reveal>
          <a href="#" className="btn-primary group">
            View Our All Blog Post
            <Arrow />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
