import type { Metadata } from "next";
import { Editorial } from "../Editorial";
export const metadata: Metadata = {
  title: "Design, Development & Marketing Services | Vision Thoughts",
  description:
    "Choose web design, development, e-commerce, mobile app, digital marketing or hosting support for your next digital project.",
  alternates: { canonical: "https://visionthoughts.com/services" },
  robots: { index: false, follow: true },
};
export default function Page() {
  return <Editorial kind="services" />;
}
