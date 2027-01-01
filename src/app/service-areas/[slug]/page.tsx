import { ServiceAreaDetailPage } from "@/components/service-areas/ServiceAreaDetailPage";
import { serviceAreaDetails } from "@/data/serviceAreaDetails";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ServiceAreaRegionLocations } from "@/components/service-areas/ServiceAreaRegionLocations";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  getServiceAreaLocation,
  getServiceAreaRegion,
  serviceAreaLocations,
  serviceAreaRegions,
} from "@/data/serviceAreas";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...serviceAreaRegions, ...serviceAreaLocations].map(({ slug }) => ({
    slug,
  }));
}

type ServiceAreaPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ServiceAreaPageProps): Promise<Metadata> {
  const { slug } = await params;
  const region = getServiceAreaRegion(slug);
  if (region) {
    return {
      title: `${region.name} Hood & Exhaust Cleaning | Boston Hood & Duct`,
      description: `Explore commercial kitchen hood and exhaust cleaning locations across ${region.name}. Find local areas, corridors, and ZIP code coverage.`,
      alternates: {
        canonical: `https://bostonhoodandduct.com/service-areas/${region.slug}/`,
      },
    };
  }

  const location = getServiceAreaLocation(slug);
  if (!location) notFound();

  const { title, description, image } = serviceAreaDetails[slug];
  const url = "https://bostonhoodandduct.com/service-areas/" + slug + "/";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: [{ url: "https://bostonhoodandduct.com" + image.src, alt: image.alt }],
    },
  };
}

export default async function ServiceAreaLocationPage({
  params,
}: ServiceAreaPageProps) {
  const { slug } = await params;
  const region = getServiceAreaRegion(slug);
  if (region) {
    const regionStructuredData = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Commercial Kitchen Hood & Exhaust Cleaning in ${region.name}`,
      areaServed: {
        "@type": "Place",
        name: region.name,
      },
      serviceType: [
        "Commercial Kitchen Hood Cleaning",
        "Exhaust Duct Cleaning",
        "NFPA 96 Inspection Support",
      ],
      provider: {
        "@type": "LocalBusiness",
        name: "Boston Hood & Duct",
        url: "https://bostonhoodandduct.com/",
        telephone: "+18578000890",
      },
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(regionStructuredData),
          }}
        />
        <section className="border-b border-blue-200/50 bg-gradient-to-br from-[#F8FBFF] via-[#EDF5FF] to-[#DCEBFF] pb-12 pt-36 sm:pb-16 sm:pt-44">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#E11D2E]">
              Main service region
            </p>
            <h1 className="mt-3 max-w-4xl text-4xl font-black leading-tight tracking-tight text-[#0B1F3A] sm:text-5xl">
              Hood &amp; Exhaust Cleaning in {region.name}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {region.description} Select a featured location below to open
              its service detail page, or use the ZIP-code list for other
              locations.
            </p>
            <div className="mt-8">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Areas We Serve", href: "/service-areas/" },
                  { label: region.name },
                ]}
              />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <ServiceAreaRegionLocations region={region} />
          <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-[#F4F7FB] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h2 className="font-extrabold text-[#0B1F3A]">
                Need hood or exhaust cleaning in this region?
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Ask our team about scheduling and service availability.
              </p>
            </div>
            <Link
              href="/contact#contact-form"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#071629]"
            >
              Contact us <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
          <Link
            href="/service-areas/"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1F3A] hover:text-[#E11D2E]"
          >
            <ArrowLeft className="h-4 w-4" />
            View all Massachusetts areas
          </Link>
        </div>
      </>
    );
  }

  const location = getServiceAreaLocation(slug);
  if (!location) notFound();

  return <ServiceAreaDetailPage location={location} detail={serviceAreaDetails[slug]} />;
}
