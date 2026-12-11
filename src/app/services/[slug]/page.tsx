import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceLandingTemplate } from "@/components/ServiceLandingTemplate";
import { serviceDetailsBySlug, type ServiceSlug } from "@/data/services";

const slugs = Object.keys(serviceDetailsBySlug) as ServiceSlug[];

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const spec = serviceDetailsBySlug[slug as ServiceSlug];
  if (!spec) return { title: "Service Not Found" };
  return {
    title: spec.navTitle,
    description: spec.lead,
  };
}

export default async function ServiceSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spec = serviceDetailsBySlug[slug as ServiceSlug];
  if (!spec) notFound();
  return <ServiceLandingTemplate spec={spec} />;
}
