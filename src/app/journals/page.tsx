import type { Metadata } from "next";
import { JournalsSection } from "@/components/JournalsSection";

export const metadata: Metadata = {
  title: "Journals | Portion Track",
  description:
    "90-day PortionTrack Journals for balanced eating without calorie counting. Paperback on Amazon, or lay-flat spiral printed to order. English and Spanish editions.",
  alternates: {
    canonical: "https://portiontrack.com/journals",
  },
  openGraph: {
    title: "Journals | Portion Track",
    description:
      "90-day PortionTrack Journals. Use them on their own or with the app.",
    url: "https://portiontrack.com/journals",
    siteName: "Portion Track",
    type: "website",
  },
};

export default function JournalsPage() {
  return (
    <main>
      <JournalsSection asPage />
    </main>
  );
}
