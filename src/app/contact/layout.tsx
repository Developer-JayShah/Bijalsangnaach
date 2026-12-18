import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Bijalsangkathak Academy for class enquiries, trial sessions, or wedding & event choreography.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
