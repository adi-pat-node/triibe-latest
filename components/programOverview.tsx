"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "./header";
import Footer from "./footer";
import WorldMapSection from "@/components/triibe100/WorldMapSection";

export default function ProgramOverviewTest() {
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
              <div className="border border-[#002c19] px-6 py-5 flex items-center justify-center rounded-2xl bg-[#002c19] shadow-sm transition-all duration-300 hover:shadow-md">
                <h4 className="text-lg font-bold text-center text-white whitespace-nowrap">
                  Direct funding
                </h4>
              </div>

              <div className="border border-[#002c19] px-6 py-5 flex items-center justify-center rounded-2xl bg-[#002c19] shadow-sm transition-all duration-300 hover:shadow-md">
                <h4 className="text-lg font-bold text-center text-white whitespace-nowrap">
                  Operational support
                </h4>
              </div>

              <div className="border border-[#002c19] px-6 py-5 flex items-center justify-center rounded-2xl bg-[#002c19] shadow-sm transition-all duration-300 hover:shadow-md">
                <h4 className="text-lg font-bold text-center text-white whitespace-nowrap">
                  Peer visibility
                </h4>
              </div>
            </div>
          </div>
        </section>

        <section className="pt-8 md:pt-10 pb-20 px-4 md:px-12 lg:px-24 bg-white w-full">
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

              <div className="flex-1 text-center md:text-left flex flex-col justify-center w-full px-4 sm:px-0">
                <h3 className="text-xl sm:text-2xl lg:text-[25px] xl:text-[27px] font-medium mb-4 max-w-xl mx-auto md:mx-0 leading-[1.4] tracking-tight">
                  <span className="block">
                    In 2025, these founders spanned 23 countries, represented
                    653 years of nonprofit leadership,
                  </span>{" "}
                  and collectively raised $15.5M.
                </h3>

                <div className="text-xl sm:text-2xl lg:text-[25px] xl:text-[27px] font-medium flex flex-col gap-1 leading-[1.45] tracking-tight max-w-xl mx-auto md:mx-0">
                  Purposefy, a company that measures social impact, <br /> found
                  every dollar donated yields $3.60 in social return.
                </div>
              </div>
            </div>

            <div className="w-full max-w-[900px] mx-auto px-4 md:px-8 py-5 transition-all duration-300 hover:scale-[1.02]">
              <div className="bg-white border border-gray-200 rounded-3xl px-8 md:px-12 py-7 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
                <p className="text-xl md:text-xl font-medium text-[#002c19] text-center md:text-left">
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

        <section className="py-12 w-full px-4 md:px-25 lg:px-50">
          <div className="w-full max-w-[1200px] mx-auto transition-all duration-300 hover:scale-[1.02]">
            <div className="bg-white border border-gray-200 rounded-3xl px-8 md:px-12 py-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-2xl md:text-3xl font-medium text-[#002c19]">
                Hear from our philentrepreneurs
              </p>

              <Link
                href="/talk"
                className="inline-flex items-center justify-center h-[44px] px-10 rounded-sm font-semibold text-base bg-[#002c19] text-white hover:bg-[#1C5945] whitespace-nowrap transition-all duration-300   hover:text-white hover:scale-105"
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
    </>
  );
}
