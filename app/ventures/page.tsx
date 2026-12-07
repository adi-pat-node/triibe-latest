import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/header";
import SimplifiedFooter from "@/components/simplified-footer";

export const metadata: Metadata = {
  title: "Pre-seed venture fund | TRIIBE",
  description:
    "Philanthropy is the most overlooked network for venture. Half our carry backs nonprofit founders under 30.",
  alternates: {
    canonical: "https://www.triibe.org/ventures",
  },
};

const page = () => {
  return (
    <main className="min-h-screen flex flex-col bg-white">
      <Header />

      <section className="flex-1 pt-28 md:pt-36 pb-20 md:pb-28 px-4 sm:px-6 bg-white flex items-center">
        <div className="w-full max-w-[780px] mx-auto text-[#002c19]">
          <h1 className="mb-10 md:mb-12">
            <Image
              src="/images/TRIIBELOGOS/TRIIBE VENTURES.jpeg"
              alt="TRIIBE Ventures"
              width={390}
              height={48}
              priority
              className="h-auto w-full max-w-[290px] sm:max-w-[340px] md:max-w-[380px] object-contain"
            />
          </h1>

          <div className="space-y-6 text-lg sm:text-xl leading-relaxed text-[#002c19]/90 font-normal">
            <p>
              TRIIBE was founded 2 years ago on a shared belief in philanthropy.
              Along the way, we made friends with philanthropists, entrepreneurs
              and investors, reaching far beyond nonprofits.
            </p>

            <p>
              These relationships led to the creation of TRIIBE Ventures, a
              generalist seed fund with 50% of its carry going to TRIIBE to
              support the TRIIBE I00.
            </p>

            <p>
              Our thesis is that philanthropy is the most overlooked network in
              venture. It gives us access to founders outside traditional
              investment circles, and gives them connections money can&apos;t
              buy.
            </p>
          </div>

          <div className="mt-14 md:mt-16 pt-6 border-t border-gray-200">
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              TRIIBE Ventures is a separate fund from TRIIBE Futures Inc.
              501(c)(3). This page is not an offer to sell securities.
            </p>
          </div>
        </div>
      </section>
      <SimplifiedFooter />
    </main>
  );
};

export default page;
