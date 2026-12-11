import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceLandingTemplate } from "@/components/ServiceLandingTemplate";
import { serviceDetailsBySlug, type ServiceSlug } from "@/data/services";
import { siteConfig } from "@/data/site-config";

const slugs = Object.keys(serviceDetailsBySlug) as ServiceSlug[];

export function generateStaticParams() {
  return slugs.map((service) => ({ service }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service } = await params;
  const spec = serviceDetailsBySlug[service as ServiceSlug];
  if (!spec) return { title: "Service Not Found" };
  return {
    title: `${spec.navTitle} in Noida & Delhi NCR`,
    description: `${spec.lead} Served by ${siteConfig.brandName}.`,
  };
}

export default async function DelhiServicePage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  const spec = serviceDetailsBySlug[service as ServiceSlug];
  if (!spec) notFound();
  return <ServiceLandingTemplate spec={spec} />;
}
