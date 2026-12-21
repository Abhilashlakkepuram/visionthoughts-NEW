import type { Metadata } from "next";
import { Editorial } from "../Editorial";
export const metadata: Metadata = {
  title: "Start a Project | Contact Vision Thoughts Hyderabad",
  description:
    "Contact Vision Thoughts in Kukatpally, Hyderabad to discuss a website, application, e-commerce or digital marketing project.",
  alternates: { canonical: "https://visionthoughts.com/contact" },
  robots: { index: false, follow: true },
};
export default function Page() {
  return <Editorial kind="contact" />;
}
