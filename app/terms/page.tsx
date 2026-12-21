import type { Metadata } from "next";
import { Editorial } from "../Editorial";
export const metadata: Metadata = {
  title: "Terms of Service | Vision Thoughts",
  description:
    "Conditions for using the Vision Thoughts website and published project materials.",
  alternates: { canonical: "https://visionthoughts.com/terms" },
  robots: { index: false, follow: true },
};
export default function Page() {
  return <Editorial kind="legal" slug="terms" />;
}
