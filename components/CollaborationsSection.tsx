"use client";

import React from "react";

type Partner = {
  src: string;
  alt: string;
  priority: boolean;
  needsWhiteBg?: boolean;
  boost?: boolean;
};

// Priority first: Hornbill, Nagaland Govt, Nagaland Tourism — then TXG, NIS
const PARTNERS: Partner[] = [
  {
    src: "/Hornbill Logo.png",
    alt: "Hornbill Festival",
    priority: true,
  },
  {
    src: "/Nagaland Govt.png",
    alt: "Government of Nagaland",
    priority: true,
  },
  {
    src: "/Nagaland Tourism LOGO  Final (1).png",
    alt: "Nagaland Tourism",
    priority: true,
    needsWhiteBg: true,
  },
  {
    src: "/TXGColour.png",
    alt: "TXG Expo Nagaland",
    priority: false,
  },
  {
    src: "/nis-logo.png",
    alt: "Nagaland Influencers Summit",
    priority: false,
    needsWhiteBg: true,
    // Dark artwork needs a bit more size + padding to read on black
    boost: true,
  },
];

export default function CollaborationsSection() {
  return (
    <section
      id="collaborations"
      className="py-16 sm:py-24 bg-[#050507] border-t border-white/10 text-white scroll-mt-20"
    >
      <div className="max-w-container-max mx-auto px-4 sm:px-8">

        <div className="mb-10 sm:mb-14">
          <p className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-[0.3em] mb-3">
            Partners & work
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            Collaborations
          </h2>
        </div>

        {/* Phone-first logo wall — priority partners lead */}
        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 md:gap-10">
          {PARTNERS.map((partner) => {
            const sizeClass = partner.priority
              ? "h-16 sm:h-20 md:h-24"
              : partner.boost
                ? "h-14 sm:h-16 md:h-20"
                : "h-12 sm:h-14 md:h-16";

            const maxWClass = partner.boost
              ? "max-w-[170px] sm:max-w-[210px]"
              : "max-w-[140px] sm:max-w-[180px]";

            return (
              <div
                key={partner.src}
                className={`
                  flex items-center justify-center
                  ${partner.needsWhiteBg
                    ? partner.boost
                      ? "bg-white rounded-2xl p-4 sm:p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.35)]"
                      : "bg-white rounded-2xl p-3 sm:p-4"
                    : "bg-white/5 border border-white/10 rounded-2xl px-4 py-3 sm:px-5 sm:py-4"
                  }
                `}
                title={partner.alt}
              >
                <img
                  src={encodeURI(partner.src)}
                  alt={partner.alt}
                  className={`${sizeClass} w-auto ${maxWClass} object-contain`}
                  loading="lazy"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
