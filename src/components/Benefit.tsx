"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Accordion, { type QA } from "./Accordion";
import Arrow from "./Arrow";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion";

const ITEMS: QA[] = [
  {
    q: "Digital Marketing Agencies",
    a: "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.",
  },
  {
    q: "E-commerce & Local Businesses",
    a: "Social proof sells. Boost followers, reviews engagement and page likes on the platforms your customers already use, so new visitors trust your store faster. Start small from $0.01 and scale only what converts.",
  },
  {
    q: "Influencers & Content Creators",
    a: "Get your content in front of more people with views, likes and followers that kick-start the algorithm. Drip-feed delivery keeps growth looking natural while you focus on creating.",
  },
  {
    q: "Musicians & Artists",
    a: "Grow plays, monthly listeners and followers on Spotify, SoundCloud and YouTube so your releases reach playlists, curators and new fans from day one.",
  },
  {
    q: "Startups & New Brands",
    a: "Launch with credibility. Build an audience across every major platform at wholesale prices, without hiring an agency or burning your early marketing budget.",
  },
  {
    q: "Non-Profits & Event Organisers",
    a: "Spread the word about causes and events faster. Boost reach, shares and RSVPs on Facebook, Instagram and X with affordable services that stretch every taka and dollar.",
  },
];

export default function Benefit() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], [-120, 60]);

  return (
    <section ref={ref} className="relative overflow-hidden py-16 lg:pt-[173.5px] lg:pb-[173.5px]">
      <motion.img loading="lazy"
        src="/img/benefit/waves.svg"
        alt=""
        aria-hidden
        style={{ x }}
        className="pointer-events-none absolute top-0 left-[calc(50%-1496px)] h-[1411px] w-[2993px] max-w-none"
      />

      <div className="container-x relative flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-[30px]">
        <div className="flex flex-col items-center gap-8 lg:w-[520px] lg:items-start">
          <SectionHeading
            align="left"
            maxW="max-w-[520px]"
            tag="Who can benefit"
            title={
              <span className="capitalize">
                <span className="text-brand">Who Can Benefit</span> from <br className="hidden lg:block" />
                Our SMM Services?
              </span>
            }
          >
            <p className="lg:max-w-[357px]">
              From solo creators to large agencies, our panel serves anyone who needs faster, more reliable social
              media growth at a price that makes sense for their budget.
            </p>
          </SectionHeading>
          <Reveal delay={0.1}>
            <a href="#" className="btn-primary group">
              Don&apos;t Wait
              <Arrow />
            </a>
          </Reveal>
        </div>

        <div className="w-full lg:max-w-[685px]">
          <Accordion items={ITEMS} />
        </div>
      </div>
    </section>
  );
}
