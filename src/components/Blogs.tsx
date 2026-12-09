"use client";

import { motion } from "motion/react";
import Arrow from "./Arrow";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion";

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
    title: "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from",
    excerpt:
      "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments,...",
  },
  {
    img: "3",
    tag: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title: "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    excerpt:
      "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...",
  },
];

export default function Blogs() {
  return (
    <section className="relative mt-20 lg:mt-[150px]">
      <div className="container-x flex flex-col items-center gap-12 lg:gap-[60px]">
        <SectionHeading
          tag="Our Blogs"
          maxW="max-w-[619px]"
          title={
            <>
              Recently Posted <span className="text-brand">Blog</span>
            </>
          }
        >
          This section addresses frequently asked questions to help you better understand our services, timelines,
          and how we deliver consistent, high-quality results.
        </SectionHeading>

        <div className="grid w-full grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-[31px]">
          {POSTS.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
              className="group flex flex-col gap-6"
            >
              <a
                href="#"
                className="gborder relative block aspect-[446/326] overflow-hidden rounded-[20px]"
                style={{
                  ["--gb-fill" as string]: "linear-gradient(#09090b, #09090b)",
                  ["--gb" as string]: "linear-gradient(135deg, rgba(253,245,166,0.4), rgba(184,135,70,0.4))",
                }}
              >
                <img                   loading="lazy" src={`/img/blog/${p.img}.webp`}
                  alt=""
                  className="absolute top-[-4.3%] left-0 h-[104.3%] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute right-6 bottom-6 rounded-full bg-snow px-3 py-1 text-[12px] leading-[1.5] font-medium text-brand">
                  {p.tag}
                </span>
              </a>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <p className="text-[14px] leading-[18px] font-medium text-brand">{p.date}</p>
                  <h3 className="text-[20px] leading-[1.5] font-semibold text-snow transition-colors group-hover:text-brand">
                    <a href="#">{p.title}</a>
                  </h3>
                  <p className="text-[14px] leading-[1.5] text-body">{p.excerpt}</p>
                </div>
                <a href="#" className="group/rm flex w-fit items-center gap-2 text-[16px] font-semibold text-brand">
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 group-hover/rm:bg-[length:100%_1px]">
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
