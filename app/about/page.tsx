import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";
import { CoreValues } from "@/components/CoreValues";
import { GroupBanner } from "@/components/GroupBanner";
import { PageHeader } from "@/components/PageHeader";
import { WhyChoose } from "@/components/WhyChoose";

export const metadata: Metadata = {
  title: {
    absolute:
      "About SSG Containers Manufacturing · Container Fabrication Lahore",
  },
  description:
    "About SSG Containers Manufacturing: portable, customized container spaces for commercial, industrial and residential use, manufactured in Lahore.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "About Us" }]}
        title="About"
        highlight="SSG Containers Manufacturing"
        description="Portable, customized container spaces for commercial, industrial and residential use."
      />
      <AboutSection />
      <CoreValues />
      <WhyChoose />
      <GroupBanner />
    </>
  );
}
