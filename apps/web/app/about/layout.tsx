import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Euler",
  description:
    "Learn about Euler's approach to helping teams turn scattered information into clear next steps—with AI agents and human judgment working together.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
