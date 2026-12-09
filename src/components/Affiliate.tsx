"use client";

import { motion } from "motion/react";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion";
import { Rays, SignUpFree } from "./Story";

export default function Affiliate() {
  return (
    <section className="relative overflow-hidden py-16 lg:py-11">
      <Rays />
      <div className="container-x relative flex flex-col items-center gap-12 lg:flex-row lg:justify-between lg:gap-10">
        <div className="flex w-full max-w-[520px] flex-col items-center gap-8 lg:items-start">
          <SectionHeading
            align="left"
            maxW="max-w-[534px]"
            tag="Affiliate & Child Panel"
            title={
              <span className="capitalize text-brand">
                <span className="text-snow">Want to Earn Money with</span> Affiliate{" "}
                <br className="hidden lg:block" />& Child Panel in Bangladesh?
              </span>
            }
          >
            <div className="flex flex-col gap-2 lg:max-w-[520px]">
              <p>
                If you&apos;re interested in partnering with us and starting to earn through our Affiliate or Child
                Panel program, this is the perfect opportunity for you. We provide high profit margins, a private
                child panel setup, and a super easy earning system — even if you have no technical skills.
              </p>
              <p>Contact Us Now &amp; Start Earning Instantly (Limited Offer).</p>
            </div>
          </SectionHeading>
          <Reveal delay={0.15}>
            <SignUpFree />
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 60, rotate: 3 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[557px]"
        >
          <motion.img loading="lazy"
            src="/img/affiliate/illustration.webp"
            alt="Smiling partner giving two thumbs up beside a control panel and network icons"
            className="block h-auto w-full"
            width={557}
            height={586}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
