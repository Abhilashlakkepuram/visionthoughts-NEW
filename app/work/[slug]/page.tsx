import type { Metadata } from "next";
import { projects } from "../../data";
import { Editorial } from "../../Editorial";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params,
    p = projects.find((x) => x.slug === slug);
  return p
    ? {
        title: p.name + " Website Case Study | Vision Thoughts",
        description: p.summary,
        alternates: { canonical: "https://visionthoughts.com/work/" + slug },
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
  if (!projects.some((p) => p.slug === slug)) notFound();
  return <Editorial kind="project" slug={slug} />;
}
