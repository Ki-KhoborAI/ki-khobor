"use client";

import React, { useState, useCallback } from "react";

// ─── Product URLs ────────────────────────────────────────────────────────────
const TXG_URL = "https://www.ki-khobor.com/txg-nagaland/help-desk";
const NIS_URL = "https://nis.ki-khobor.com/";
const HORNBILL_URL = "https://hornbill.ki-khobor.com/";
// ─────────────────────────────────────────────────────────────────────────────

export default function TrustSection() {
  const [txgOpen, setTxgOpen] = useState(false);
  const [nisOpen, setNisOpen] = useState(false);
  const [hornbillOpen, setHornbillOpen] = useState(false);

  const toggleTxg = useCallback(() => setTxgOpen((v) => !v), []);
  const toggleNis = useCallback(() => setNisOpen((v) => !v), []);
  const toggleHornbill = useCallback(() => setHornbillOpen((v) => !v), []);

  return (
    <section id="products-services" className="py-20 sm:py-28 bg-[#050507] border-t border-white/10 text-white scroll-mt-20">
      <div className="max-w-container-max mx-auto px-4 sm:px-8">

        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <p className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-[0.3em] mb-3">
            Built by Ki-Khobor
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            Products & Services
          </h2>
        </div>

        {/* Cards Grid — responsive two-column layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 w-full max-w-3xl">

          {/* ── Card: Ki-Khobor TXG (compact + dropdown) ─────────────────── */}
          <div
            className={`
              relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c11]
              transition-all duration-300 ease-out h-full
              hover:border-white/20 hover:bg-[#111118]
              ${txgOpen ? "border-white/20 bg-[#111118]" : ""}
            `}
          >
            <div className="relative z-10 p-6 sm:p-7 flex flex-col">

              <div className="flex items-start justify-between mb-5 gap-3">
                <div className="flex items-center justify-center w-[72px] h-[56px] sm:w-[88px] sm:h-[64px] bg-white/5 border border-white/10 rounded-2xl overflow-hidden relative">
                  <img
                    src="/TXGColour.png"
                    alt="Ki-Khobor TXG logo"
                    className="max-h-[40px] sm:max-h-[48px] max-w-full w-auto object-contain"
                  />
                </div>

                <a
                  href={TXG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Ki-Khobor TXG website"
                  className="material-symbols-outlined text-slate-600 text-xl shrink-0 transition-colors duration-300 hover:text-white focus:outline-none focus-visible:text-white"
                >
                  arrow_outward
                </a>
              </div>

              <div className="mb-2">
                <p className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Ki-Khobor TXG</p>
              </div>

              <p className="text-xs sm:text-sm text-slate-500 font-medium tracking-wide mb-4">
                Smart Event & Venue Help Desk
              </p>

              <button
                type="button"
                onClick={toggleTxg}
                aria-expanded={txgOpen}
                aria-controls="txg-details"
                className="flex items-center justify-between w-full gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-left text-xs sm:text-sm text-slate-300 transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <span>{txgOpen ? "Hide details" : "More info"}</span>
                <span
                  className={`material-symbols-outlined text-lg text-slate-500 transition-transform duration-300 ${
                    txgOpen ? "rotate-180" : ""
                  }`}
                >
                  expand_more
                </span>
              </button>

              <div
                id="txg-details"
                className={`
                  grid transition-[grid-template-rows,opacity] duration-300 ease-out
                  ${txgOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"}
                `}
              >
                <div className="overflow-hidden">
                  <div className="flex flex-col gap-4">
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      TXG Help Desk is a smart, phone-first information platform designed to help visitors ask, discover, and navigate TXG — from event schedules and venues to FAQs, transportation, and real-time event updates, powered by Ki-Khobor.
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {["Event Schedules", "Venue Navigation", "Real-Time Updates", "Phone-First"].map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] sm:text-xs text-slate-400 border border-white/10 rounded-full px-2.5 py-1 bg-white/5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={TXG_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-300 hover:text-white transition-colors"
                    >
                      <span>Open TXG site</span>
                      <span className="material-symbols-outlined text-base">arrow_outward</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Card: NIS 2026 (compact + dropdown) ──────────────────────── */}
          <div
            className={`
              relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c11]
              transition-all duration-300 ease-out h-full
              hover:border-white/20 hover:bg-[#111118]
              ${nisOpen ? "border-white/20 bg-[#111118]" : ""}
            `}
          >
            <div className="relative z-10 p-6 sm:p-7 flex flex-col">

              <div className="flex items-start justify-between mb-5 gap-3">
                {/* nis-logo.png: no-space filename for Linux/Vercel compatibility */}
                <div className="flex items-center justify-center w-[72px] h-[56px] sm:w-[88px] sm:h-[64px] bg-white/5 border border-white/10 rounded-2xl overflow-hidden relative">
                  <img
                    src="/nis-logo.png"
                    alt="NIS 2026 logo"
                    className="w-full h-full object-contain"
                    style={{ mixBlendMode: "multiply" }}
                  />
                </div>

                <a
                  href={NIS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Ki-Khobor NIS website"
                  className="material-symbols-outlined text-slate-600 text-xl shrink-0 transition-colors duration-300 hover:text-white focus:outline-none focus-visible:text-white"
                >
                  arrow_outward
                </a>
              </div>

              <div className="mb-2">
                <p className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Ki-Khobor NIS</p>
              </div>

              <p className="text-xs sm:text-sm text-slate-500 font-medium tracking-wide mb-4">
                NIS 2026 Event Companion
              </p>

              <button
                type="button"
                onClick={toggleNis}
                aria-expanded={nisOpen}
                aria-controls="nis-details"
                className="flex items-center justify-between w-full gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-left text-xs sm:text-sm text-slate-300 transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <span>{nisOpen ? "Hide details" : "More info"}</span>
                <span
                  className={`material-symbols-outlined text-lg text-slate-500 transition-transform duration-300 ${
                    nisOpen ? "rotate-180" : ""
                  }`}
                >
                  expand_more
                </span>
              </button>

              <div
                id="nis-details"
                className={`
                  grid transition-[grid-template-rows,opacity] duration-300 ease-out
                  ${nisOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"}
                `}
              >
                <div className="overflow-hidden">
                  <div className="flex flex-col gap-4">
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      A two-day creator-focused summit bringing together influencers, artists, performers, entrepreneurs and young creatives to connect, learn, collaborate and create meaningful impact beyond social media. Featuring workshops, panel discussions, networking, live performances, a concert and the NIS Awards 2026.
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {["Creators", "Networking", "Workshops", "NIS Awards"].map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] sm:text-xs text-slate-400 border border-white/10 rounded-full px-2.5 py-1 bg-white/5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={NIS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-300 hover:text-white transition-colors"
                    >
                      <span>Open NIS site</span>
                      <span className="material-symbols-outlined text-base">arrow_outward</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Card: Hornbill 2026 (compact + dropdown) ─────────────────── */}
          <div
            className={`
              relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c11]
              transition-all duration-300 ease-out h-full
              hover:border-white/20 hover:bg-[#111118]
              ${hornbillOpen ? "border-white/20 bg-[#111118]" : ""}
            `}
          >
            <div className="relative z-10 p-6 sm:p-7 flex flex-col">

              {/* Top row: partner logos + visit link */}
              <div className="flex items-start justify-between mb-5 gap-3">
                <div className="flex items-center gap-2.5 sm:gap-3 px-2.5 py-2 sm:px-3 sm:py-2.5 bg-white/5 border border-white/10 rounded-2xl">
                  <img
                    src={encodeURI("/Hornbill Logo.png")}
                    alt="Hornbill Festival logo"
                    className="h-12 sm:h-14 w-auto object-contain"
                  />
                  <img
                    src={encodeURI("/Nagaland Govt.png")}
                    alt="Government of Nagaland logo"
                    className="h-12 sm:h-14 w-auto object-contain"
                  />
                  {/* White plate so dark tourism artwork stays readable */}
                  <div className="bg-white rounded-xl p-1.5 sm:p-2 flex items-center justify-center shrink-0">
                    <img
                      src={encodeURI("/Nagaland Tourism LOGO  Final (1).png")}
                      alt="Nagaland Tourism logo"
                      className="h-10 sm:h-12 w-auto object-contain"
                    />
                  </div>
                </div>

                <a
                  href={HORNBILL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Ki-Khobor Hornbill website"
                  className="material-symbols-outlined text-slate-600 text-xl shrink-0 transition-colors duration-300 hover:text-white focus:outline-none focus-visible:text-white"
                >
                  arrow_outward
                </a>
              </div>

              <div className="mb-2">
                <p className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Ki-Khobor Hornbill</p>
              </div>

              <p className="text-xs sm:text-sm text-slate-500 font-medium tracking-wide mb-4">
                Hornbill Festival 2026 guide
              </p>

              {/* Dropdown toggle — expands details without hover */}
              <button
                type="button"
                onClick={toggleHornbill}
                aria-expanded={hornbillOpen}
                aria-controls="hornbill-details"
                className="flex items-center justify-between w-full gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-left text-xs sm:text-sm text-slate-300 transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <span>{hornbillOpen ? "Hide details" : "More info"}</span>
                <span
                  className={`material-symbols-outlined text-lg text-slate-500 transition-transform duration-300 ${
                    hornbillOpen ? "rotate-180" : ""
                  }`}
                >
                  expand_more
                </span>
              </button>

              {/* Accordion panel */}
              <div
                id="hornbill-details"
                className={`
                  grid transition-[grid-template-rows,opacity] duration-300 ease-out
                  ${hornbillOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"}
                `}
              >
                <div className="overflow-hidden">
                  <div className="flex flex-col gap-4">
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      Know what&apos;s on at Hornbill 2026. Check today&apos;s events, find venues, and plan your day around Kisama and Kohima — built with the Government of Nagaland and Nagaland Tourism.
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {["Daily Schedule", "Venues", "What's On", "Kisama & Kohima"].map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] sm:text-xs text-slate-400 border border-white/10 rounded-full px-2.5 py-1 bg-white/5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={HORNBILL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-300 hover:text-white transition-colors"
                    >
                      <span>Open Hornbill site</span>
                      <span className="material-symbols-outlined text-base">arrow_outward</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
