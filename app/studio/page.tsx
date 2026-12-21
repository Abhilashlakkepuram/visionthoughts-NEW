import type { Metadata } from "next";
import { Editorial } from "../Editorial";
export const metadata: Metadata = {
  title: "About Vision Thoughts | Hyderabad Digital Studio",
  description:
    "Meet Vision Thoughts, a digital design, development and marketing studio based in Kukatpally, Hyderabad.",
  alternates: { canonical: "https://visionthoughts.com/studio" },
  robots: { index: false, follow: true },
};
export default function Page() {
  return <Editorial kind="studio" />;
}
