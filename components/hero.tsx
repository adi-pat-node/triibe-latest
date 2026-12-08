"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const userUnmutedRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          video.muted = true;
          setIsMuted(true);
        } else if (userUnmutedRef.current) {
          video.muted = false;
          setIsMuted(false);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !isMuted;
    video.muted = nextMuted;
    userUnmutedRef.current = !nextMuted;
    setIsMuted(nextMuted);

    if (video.paused) {
      video.play().catch(() => {});
    }
  };

  return (
    <main className="pt-16">
      <section
        ref={sectionRef}
        className="relative w-full min-h-screen bg-[#101828] flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            poster="/images/summit/HeroSummit-new.png"
            className="w-full h-full object-cover object-top"
          >
            <source src="/videos/TRIIBE_HERO_VIDEO.mp4" type="video/mp4" />
          </video>

          <div className="absolute inset-0 w-full h-full bg-black/60" />
        </div>

        <div className="relative z-10 flex flex-col items-center px-6 max-w-225 mx-auto">
          {/* <div className="mt-52 md:mt-32 pb-3">
            <Image
              src="/images/TRIIBELOGOS/TRIIBE NAME WHITE.png"
              alt="TRIIBE"
              width={320}
              height={40}
              priority
            />
          </div> */}

          <div className="mt-7 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            {/* <Link
              href="/fellowship"
              className="px-6 py-3 font-bold bg-white text-[#002c19] hover:bg-gray-100 font-['DM_Sans',Helvetica] font-normal text-sm h-11 inline-flex items-center justify-center transition-colors rounded-sm h-[44px]"
            >
              Explore our Program
            </Link> */}

            {/* <Link
              href="/apply"
              className="px-6 py-3 font-bold bg-[#002c19] text-white rounded-sm h-[44px] hover:bg-[#003d24] font-['DM_Sans',Helvetica] font-normal text-sm inline-flex items-center justify-center transition-colors"
            >
              Apply to Fellowship
            </Link> */}
          </div>

          {/* <div className="flex flex-col items-center mt-2">
            <h1 className="font-['DM_Sans',Helvetica] font-bold text-white text-3xl md:text-3xl lg:text-[56px] text-center tracking-tight leading-tight max-w-200">
              Backing nonprofit <br />
              founders under 30
            </h1>
          </div> */}

          <div className="mt-15 flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4">
            {/* <p className="leading-relaxed text-lg text-white tracking-wide md:text-2xl text-center">
              Independent member of the United World Leaders
            </p> */}

            {/* <Image
              src="/UWL Raster File.png"
              alt="United World Leaders"
              width={60}
              height={60}
              className="object-contain"
              priority
            /> */}
          </div>
        </div>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute background video" : "Mute background video"}
          className="absolute bottom-6 right-6 z-20 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/55 hover:bg-black/75 text-white border border-white/25 backdrop-blur-sm transition-colors text-xs font-medium cursor-pointer"
        >
          {isMuted ? (
            <>
              <VolumeX className="w-4 h-4" />
              <span>Unmute</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4" />
              <span>Mute</span>
            </>
          )}
        </button>
      </section>
    </main>
  );
}