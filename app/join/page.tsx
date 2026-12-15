"use client";

import React, { useState } from "react";
import Image from "next/image";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Check, CheckCircle2, ExternalLink, Loader2 } from "lucide-react";

const ROLE_OPTIONS = [
  "Donor relations",
  "Public relations",
  "Social media",
] as const;

export default function JoinPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roles, setRoles] = useState<string[]>([]);
  const [whyTriibe, setWhyTriibe] = useState("");
  const [socialsFeedback, setSocialsFeedback] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleRole = (role: string) => {
    setRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim()) {
      setError("Please enter your name and email address.");
      return;
    }

    if (roles.length === 0) {
      setError("Please select at least one role you're interested in.");
      return;
    }

    if (!whyTriibe.trim() || !socialsFeedback.trim()) {
      setError("Please complete both short-answer questions before submitting.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          roles,
          whyTriibe,
          socialsFeedback,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      setError(err.message || "Failed to submit. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F5F5F5] flex flex-col">
      <Header />

      <section className="flex-1 pt-24 md:pt-32 pb-16 md:pb-24 px-4 sm:px-6 md:px-10">
        <div className="max-w-4xl mx-auto">
          {/* Page Title & Subtitle */}
          <div className="text-left mb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-[#002c19] tracking-tighter leading-none mb-3.5 flex flex-wrap items-baseline gap-x-3 gap-y-2">
              <span>Join the</span>
              <span className="relative inline-block h-[0.76em] w-[2.6em] translate-y-[0.02em]">
                <Image
                  src="/images/TRIIBELOGOS/TRIIBE NAME.png"
                  alt="TRIIBE"
                  fill
                  className="object-contain object-left"
                  priority
                />
              </span>
              <span>Team</span>
            </h1>
            <p className="text-sm sm:text-base text-[#002c19]/80 leading-relaxed">
              We&apos;re growing the team behind the TRIIBE I00, salary range
              between $800 and $2000 per month.
            </p>
          </div>

          {submitted ? (
            <div className="bg-white border border-gray-200 rounded-3xl p-10 sm:p-14 text-center shadow-sm">
              <div className="w-14 h-14 rounded-full bg-[#002c19]/10 text-[#002c19] flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 size={30} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#002c19] mb-3">
                Application received
              </h2>
              <p className="text-base text-[#002c19]/80 max-w-lg mx-auto mb-8 leading-relaxed">
                Thanks for applying, {name.trim().split(" ")[0]}. Our team will
                review your responses and follow up via email soon.
              </p>
              <button
                type="button"
                onClick={() => {
                  setName("");
                  setEmail("");
                  setRoles([]);
                  setWhyTriibe("");
                  setSocialsFeedback("");
                  setSubmitted(false);
                }}
                className="inline-flex items-center justify-center h-[44px] px-8 rounded-sm font-semibold text-sm bg-[#002c19] text-white hover:bg-[#1C5945] transition-colors cursor-pointer"
              >
                Submit another response
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-12 shadow-sm space-y-8"
            >
              {/* Name & Email Row on Desktop */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-base font-bold text-[#002c19] mb-2"
                  >
                    Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full h-12 px-4 rounded-xl border border-gray-300 text-[#002c19] placeholder:text-gray-400 focus:outline-none focus:border-[#002c19] focus:ring-1 focus:ring-[#002c19] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-base font-bold text-[#002c19] mb-2"
                  >
                    Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-12 px-4 rounded-xl border border-gray-300 text-[#002c19] placeholder:text-gray-400 focus:outline-none focus:border-[#002c19] focus:ring-1 focus:ring-[#002c19] transition-colors"
                  />
                </div>
              </div>

              {/* Roles Checkboxes */}
              <div>
                <span className="block text-base font-bold text-[#002c19] mb-1">
                  Which role are you interested in?{" "}
                  <span className="text-red-600">*</span>
                </span>
                <p className="text-xs text-[#002c19]/65 mb-3">
                  Select all that apply
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {ROLE_OPTIONS.map((role) => {
                    const checked = roles.includes(role);
                    return (
                      <button
                        key={role}
                        type="button"
                        onClick={() => toggleRole(role)}
                        className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                          checked
                            ? "border-[#002c19] bg-[#002c19]/5 text-[#002c19] font-semibold"
                            : "border-gray-200 hover:border-gray-300 text-[#002c19]/85"
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors shrink-0 ${
                            checked
                              ? "bg-[#002c19] border-[#002c19] text-white"
                              : "border-gray-300 bg-white"
                          }`}
                        >
                          {checked && <Check size={14} strokeWidth={3} />}
                        </span>
                        <span className="text-sm sm:text-base">{role}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Question 1 */}
              <div>
                <label
                  htmlFor="whyTriibe"
                  className="block text-base font-bold text-[#002c19] mb-2"
                >
                  In 2 sentences, what are you personally passionate about, and
                  how can TRIIBE support you along your journey?{" "}
                  <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="whyTriibe"
                  rows={3}
                  required
                  value={whyTriibe}
                  onChange={(e) => setWhyTriibe(e.target.value)}
                  placeholder="Your answer"
                  className="w-full p-4 rounded-xl border border-gray-300 text-[#002c19] placeholder:text-gray-400 focus:outline-none focus:border-[#002c19] focus:ring-1 focus:ring-[#002c19] transition-colors resize-y"
                />
              </div>

              {/* Question 2 + Social Links */}
              <div>
                <div className="p-4 sm:p-5 rounded-2xl bg-[#F5F5F5] border border-gray-200/80 mb-3.5 text-sm text-[#002c19]/85 text-center space-y-2">
                  <p>Take a look at and follow our socials:</p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6">
                    <a
                      href="https://instagram.com/triibe.talk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-[#002c19]/85 underline underline-offset-4 hover:text-[#002c19] transition-colors"
                    >
                      <span>instagram.com/triibe.talk</span>
                      <ExternalLink size={13} />
                    </a>
                    <a
                      href="https://www.linkedin.com/company/triibe"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-[#002c19]/85 underline underline-offset-4 hover:text-[#002c19] transition-colors"
                    >
                      <span>linkedin.com/company/triibe</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>
                  <p>
                    We know they need improvement, that&apos;s why we&apos;re
                    hiring and need your help.
                  </p>
                </div>

                <label
                  htmlFor="socialsFeedback"
                  className="block text-base font-bold text-[#002c19] mb-2"
                >
                  In 2 sentences, how do they come across to you, and what would
                  you do to improve them? <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="socialsFeedback"
                  rows={3}
                  required
                  value={socialsFeedback}
                  onChange={(e) => setSocialsFeedback(e.target.value)}
                  placeholder="Your answer"
                  className="w-full p-4 rounded-xl border border-gray-300 text-[#002c19] placeholder:text-gray-400 focus:outline-none focus:border-[#002c19] focus:ring-1 focus:ring-[#002c19] transition-colors resize-y"
                />
              </div>

              {error && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div className="pt-2 flex items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 h-[48px] px-10 rounded-sm font-bold text-base bg-[#002c19] text-white hover:bg-[#1C5945] disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    "Submit"
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setName("");
                    setEmail("");
                    setRoles([]);
                    setWhyTriibe("");
                    setSocialsFeedback("");
                    setError(null);
                  }}
                  className="text-sm font-medium text-[#002c19]/65 hover:text-[#002c19] transition-colors cursor-pointer"
                >
                  Clear form
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}