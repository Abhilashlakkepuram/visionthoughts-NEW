import type { Metadata } from "next";
import { Editorial } from "../Editorial";
export const metadata: Metadata = {
  title: "Selected Website Projects | Vision Thoughts",
  description:
    "Explore selected website work for Sharadha Collections, Kiran Interiors and GAL WAR CC.",
  alternates: { canonical: "https://visionthoughts.com/work" },
  robots: { index: false, follow: true },
};
export default function Page() {
  return <Editorial kind="work" />;
}
