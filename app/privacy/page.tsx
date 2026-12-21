import type { Metadata } from "next";
import { Editorial } from "../Editorial";
export const metadata: Metadata = {
  title: "Privacy Policy | Vision Thoughts",
  description:
    "Read how Vision Thoughts handles project enquiries and information shared through its website.",
  alternates: { canonical: "https://visionthoughts.com/privacy" },
  robots: { index: false, follow: true },
};
export default function Page() {
  return <Editorial kind="legal" slug="privacy" />;
}
