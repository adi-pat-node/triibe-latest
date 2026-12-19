import type React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "We are hiring | TRIIBE",
  description: "TRIIBE is seeking talent to help us grow our impact",
  alternates: {
    canonical: "https://www.triibe.org/join",
  },
};

export default function JoinLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
