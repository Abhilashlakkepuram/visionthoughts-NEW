import "./style.css";
import "./chapters.css";
import "./editorial.css";
import "@fontsource-variable/manrope/index.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import type { Metadata } from "next";
import { Shell } from "./Shell";
export const metadata: Metadata = {
  metadataBase: new URL("https://visionthoughts.com"),
  title: {
    default: "Vision Thoughts | Digital Design & Development, Hyderabad",
    template: "%s | Vision Thoughts",
  },
  description:
    "Vision Thoughts designs websites, builds applications and supports digital marketing from Hyderabad. Explore our work or tell us what you want to build.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Vision Thoughts",
    url: "/",
    title: "Ideas take shape. | Vision Thoughts",
    description:
      "Explore web design, development and digital marketing from Hyderabad.",
    images: ["/poster.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ideas take shape. | Vision Thoughts",
    description:
      "Web design, development and digital marketing from Hyderabad.",
    images: ["/poster.webp"],
  },
  robots: { index: false, follow: true },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
