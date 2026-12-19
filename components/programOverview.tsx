"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import Header from "./header";
import Footer from "./footer";
import WorldMapSection from "@/components/triibe100/WorldMapSection";

const pillars = [
  {
    id: "direct-funding",
    title: "Direct funding",
    image: "/images/home/4-girls-holding-painting-triibe.png",
    description:
      "Our intention is to back founders, not just projects. With gratitude to our donor community, we pool gifts into unrestricted grants for the TRIIBE I00, so they can spend more time on their work and less time fundraising.",
  },
  {
    id: "operational-support",
    title: "Operational support",
    image: "/images/photogallery/operational-support.jpeg",
    description:
      "Alongside funding, fellows receive practical support to run their organizations: AI upskilling, an AI-powered grant database, hands-on operating guidance, weekly mental performance coaching, and monthly Founder to Founder sessions with peers.",
  },
  {
    id: "peer-visibility",
    title: "Peer visibility",
    image: "/images/events/summit-5.jpeg",
    description:
      "Through TRIIBE Talks, our annual Next-Gen Summit and our media partners, we're grateful to bring emerging founders into rooms with seasoned leaders and funders, and to share their stories more widely.",
  },
] as const;

type Pillar = (typeof pillars)[number];

export default function ProgramOverviewTest() {
  const [activePillar, setActivePillar] = useState<Pillar | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePillar(null);
    };
    if (activePillar) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePillar]);
  return (
    <>
      <main className="w-full flex flex-col">
        <section className="pt-16 md:pt-20 pb-8 md:pb-10 px-4 sm:px-6 md:px-12 bg-white">
          <div className="max-w-[1040px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10">
            <div className="text-center lg:text-left text-[#002c19]">
              <h2 className="text-xl sm:text-2xl lg:text-[25px] xl:text-[27px] font-bold tracking-tight mb-4 leading-[1.4]">
                Our mission is to embed philanthropic <br /> values in future
                generations.
              </h2>
              <h2 className="text-xl sm:text-2xl lg:text-[25px] xl:text-[27px] font-bold tracking-tight leading-[1.45]">
                To do so, each year we curate an index of 100 leading <br />{" "}
                nonprofit founders under 30, called the TRIIBE I00.
              </h2>
            </div>

            <div className="w-full max-w-[260px] shrink-0 flex flex-col gap-3 lg:gap-3.5">
              {pillars.map((pillar) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillar(pillar)}
                  className="w-full border border-[#002c19] px-6 py-5 flex items-center justify-center rounded-2xl bg-[#002c19] hover:bg-[#1C5945] hover:border-[#1C5945] shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
                >
                  <span className="text-lg font-bold text-center text-white whitespace-nowrap">
                    {pillar.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="pt-8 md:pt-10 pb-8 px-4 md:px-12 lg:px-24 bg-white w-full">
          <div className="max-w-[1200px] mx-auto text-center text-[#002c19] flex flex-col items-center">
            {/* Section Header */}
            {/* <div className="flex flex-col items-center justify-center gap-2 mb-8">
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.015em] sm:whitespace-nowrap text-center">
                The next generation is already here
              </h2>
            </div> */}

            <div className="w-full max-w-[1050px] mx-auto mb-10 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-14">
              <div className="w-full max-w-[420px] sm:max-w-[480px] shrink-0 rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src="/images/home/cohorts-triibe.jpeg"
                  alt="TRIIBE Founders Group"
                  width={600}
                  height={390}
                  className="w-full h-auto object-cover rounded-2xl"
                />
              </div>

              <div className="flex-1 text-center md:text-left text-[#002c19] flex flex-col justify-center w-full px-4 sm:px-0">
                <h2 className="text-xl sm:text-2xl lg:text-[25px] xl:text-[27px] font-bold tracking-tight mb-4 leading-[1.4]">
                  In 2025, these founders spanned 23 countries, represented 653
                  years of nonprofit leadership, and collectively raised $15.5M.
                </h2>

                <h2 className="text-xl sm:text-2xl lg:text-[25px] xl:text-[27px] font-bold tracking-tight leading-[1.45]">
                  Purposefy, a company that measures social impact, found every
                  dollar donated yields $3.60 in social return.
                </h2>
              </div>
            </div>

            <div className="w-full max-w-[1000px] mx-auto pb-10 transition-all duration-300 hover:scale-[1.02]">
              <div className="bg-white border border-gray-200 rounded-3xl px-8 md:px-12 py-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
                <p className="text-2xl md:text-3xl font-medium text-[#002c19] text-center md:text-left">
                  The pipeline that philanthropy has been missing
                </p>

                <Link
                  href="/the-missing-layer"
                  className="inline-flex items-center justify-center h-[44px] px-10 rounded-sm font-semibold text-base bg-[#002c19] text-white hover:bg-[#1C5945] whitespace-nowrap transition-all duration-300 hover:text-white hover:scale-105"
                >
                  Read our report
                </Link>
              </div>
            </div>

            <div className="w-full mt-2 mb-0 bg-[#002C19] rounded-2xl p-6 sm:p-10 flex flex-col items-center">
              <p className="text-xs sm:text-lg font-medium text-white/75 mb-3 text-center tracking-[0.015em]">
                Click on a dot to meet the fellows in that region
              </p>

              <WorldMapSection />

              <div className="w-full max-w-[450px] mx-auto mt-6 transition-all duration-300 hover:scale-[1.01]">
                <div className="bg-white rounded-[24px] px-6 py-5 sm:px-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
                  <p className="text-xl sm:text-xl md:text-2xl font-medium text-[#002c19] text-center sm:text-left md:whitespace-nowrap">
                    Learn more
                  </p>

                  <Link
                    href="/100"
                    className="inline-flex items-center justify-center h-[52px] w-full sm:w-auto px-6 rounded-xl font-semibold text-lg sm:text-xl text-white bg-[#002c19] hover:bg-[#1C5945] whitespace-nowrap transition-colors shrink-0"
                  >
                    TRIIBE I00
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pt-2 pb-12 w-full px-4 md:px-25 lg:px-50">
          <div className="w-full max-w-[1200px] mx-auto transition-all duration-300 hover:scale-[1.02]">
            <div className="bg-white border border-gray-200 rounded-3xl px-8 md:px-12 py-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-2xl md:text-3xl font-medium text-[#002c19] text-center md:text-left">
                Hear from our philentrepreneurs
              </p>

              <Link
                href="/talk"
                className="inline-flex items-center justify-center h-[44px] px-10 rounded-sm font-semibold text-base bg-[#002c19] text-white hover:bg-[#1C5945] whitespace-nowrap transition-all duration-300 hover:text-white hover:scale-105"
              >
                TRIIBE Talk
              </Link>
            </div>
          </div>
        </section>

        {/* <section className="pt-0 md:pt-0 pb-16 px-4 md:px-25 lg:px-[200px] bg-white w-full">
          <div className="max-w-[1200px] mx-auto text-center text-[#002c19]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              <div className="border border-[#002c19] rounded-2xl p-8 md:p-10 flex flex-col justify-between items-center h-full">
                <div className="h-[90px] w-full flex items-center justify-center mb-4 shrink-0">
                  <Image
                    src="/images/home/TRIIBEGrants.png"
                    alt="TRIIBE Grants"
                    width={300}
                    height={90}
                    className="h-[60px] w-auto object-contain scale-[0.7]"
                  />
                </div>

                <div className="flex-1 flex items-center justify-center text-center">
                  <p className="text-lg leading-7">
                    Free, AI-powered grant database for search, application, and
                    submission tracking
                  </p>
                </div>

                <div className="w-full flex justify-center mt-8 shrink-0">
                  <Link
                    href="/grants"
                    className="flex items-center justify-center w-[200px] bg-[#002c19] text-white rounded-sm h-[44px] font-bold hover:bg-[#1C5945] transition-colors"
                  >
                    TRIIBE Grants
                  </Link>
                </div>
              </div>

              <div className="border border-[#002c19] rounded-2xl p-8 md:p-10 flex flex-col justify-between items-center h-full">
                <div className="h-[90px] w-full flex items-center justify-center mb-4 shrink-0">
                  <Image
                    src="/images/home/TRIIBETalk.jpeg"
                    alt="TRIIBE TALK"
                    width={300}
                    height={90}
                    className="h-[60px] w-auto object-contain scale-[0.7]"
                  />
                </div>

                <div className="flex-1 flex flex-col items-center justify-center text-center gap-1">
                  <p className="text-lg leading-7">
                    Intergenerational conversations,
                  </p>
                  <p className="text-lg leading-7">featuring next-gen voices</p>
                </div>

                <div className="w-full flex justify-center mt-8 shrink-0">
                  <Link
                    href="/talk"
                    className="flex items-center justify-center w-[200px] bg-[#002c19] text-white rounded-sm h-[44px] font-bold hover:bg-[#1C5945] transition-colors"
                  >
                    TRIIBE Talk
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section> */}
      </main>

      {activePillar && (
        <div
          onClick={() => setActivePillar(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/45 backdrop-blur-[2px] animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pillar-modal-title"
            className="relative w-full max-w-[960px] bg-white border border-gray-100 rounded-[32px] shadow-2xl p-8 sm:p-12 overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setActivePillar(null)}
              aria-label="Close modal"
              className="absolute top-6 right-6 w-11 h-11 rounded-full flex items-center justify-center text-[#002c19]/70 hover:text-[#002c19] hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <X size={24} />
            </button>

            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-10">
              <div className="relative w-full md:w-[360px] h-[250px] sm:h-[310px] shrink-0 rounded-2xl overflow-hidden bg-[#002c19]/5">
                <Image
                  src={activePillar.image}
                  alt={activePillar.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1 text-center md:text-left pr-0 md:pr-6">
                {/* <div className="inline-block px-4 py-1.5 rounded-full bg-[#002c19]/10 text-[#002c19] text-sm font-semibold tracking-wide mb-4">
                  Our Approach
                </div> */}
                <h3
                  id="pillar-modal-title"
                  className="text-3xl sm:text-4xl font-bold text-[#002c19] mb-4 tracking-tight"
                >
                  {activePillar.title}
                </h3>
                <p className="text-base sm:text-lg text-[#002c19]/85 leading-relaxed font-normal">
                  {activePillar.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
