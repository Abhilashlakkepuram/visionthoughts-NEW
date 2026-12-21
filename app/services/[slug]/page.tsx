import type { Metadata } from "next";
import { services } from "../../data";
import { Editorial } from "../../Editorial";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params,
    s = services.find((x) => x.slug === slug);
  return s
    ? {
        title: s.title,
        description: s.lead,
        alternates: {
          canonical: "https://visionthoughts.com/services/" + slug,
        },
        robots: { index: false, follow: true },
      }
    : {};
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!services.some((s) => s.slug === slug)) notFound();
  return <Editorial kind="service" slug={slug} />;
}
