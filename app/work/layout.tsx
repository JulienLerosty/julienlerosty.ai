import type { Metadata } from "next";

// QA L1: /work shared the homepage's title and description because the
// page itself is a client component and cannot export metadata.
// A server layout can, so /work gets its own title here.
export const metadata: Metadata = {
  title: "Work with Julien // AI Engineer",
  description:
    "Strategy calls, AI engineering audits, and the AI for Hardware Engineers cohort — production AI systems, not demos.",
  openGraph: {
    title: "Work with Julien // AI Engineer",
    description:
      "Strategy calls, AI engineering audits, and the AI for Hardware Engineers cohort.",
  },
};

export default function WorkLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
