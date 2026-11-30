"use client";
import React from "react";
import { InfiniteMovingCards } from "./ui/InfiniteMovingCards";
import { testimonials } from "@/data";
import { useLanguage } from "@/lib/i18n";

const Clients = () => {
  const { t } = useLanguage();

  return (
    <section id="testimonials" className="relative py-20 sm:py-24 scroll-mt-24">
      <div className="mb-12 text-center">
        <span className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-emerald-600 dark:text-emerald-300/90 mb-3">
          {t.testimonials.eyebrow}
        </span>
        <h2 className="heading">
          {t.testimonials.headingStart}{" "}
          <span className="gradient-text">
            {t.testimonials.headingHighlight}
          </span>
        </h2>
      </div>

      <div className="flex flex-col items-center">
        <InfiniteMovingCards
          items={testimonials}
          direction="left"
          speed="slow"
        />
      </div>
    </section>
  );
};

export default Clients;
