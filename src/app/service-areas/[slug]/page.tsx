import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { ServiceAreaRegionLocations } from "@/components/service-areas/ServiceAreaRegionLocations";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  getServiceAreaLocation,
  getServiceAreaRegion,
  serviceAreaLocations,
  serviceAreaPhases,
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

  return {
    title: `${location.name} Hood & Exhaust Cleaning | Boston Hood & Duct`,
    description: `Commercial kitchen hood and exhaust cleaning, NFPA 96 inspection support, and ventilation services in ${location.name}. View local corridors and ZIP code coverage.`,
    alternates: {
      canonical: `https://bostonhoodandduct.com/service-areas/${location.slug}/`,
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
              {region.description} Select a high-volume location below to open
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

  const phase = serviceAreaPhases.find(
    (serviceAreaPhase) => serviceAreaPhase.phase === location.phase
  );
  const parentRegion = serviceAreaRegions.find((areaRegion) =>
    areaRegion.locationSlugs.includes(location.slug)
  );
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Commercial Kitchen Hood & Exhaust Cleaning in ${location.name}`,
    areaServed: {
      "@type": "Place",
      name: location.name,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <section className="border-b border-blue-200/50 bg-gradient-to-br from-[#F8FBFF] via-[#EDF5FF] to-[#DCEBFF] pb-12 pt-36 sm:pb-16 sm:pt-44">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#E11D2E]">
            Phase {location.phase} · {location.type}
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black leading-tight tracking-tight text-[#0B1F3A] sm:text-5xl">
            Hood &amp; Exhaust Cleaning in {location.name}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Local service coverage, nearby corridors, and ZIP codes for
            commercial kitchen hood cleaning and exhaust system inspection in{" "}
            {location.name}.
          </p>
          <div className="mt-8">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Areas We Serve", href: "/service-areas/" },
                ...(parentRegion
                  ? [
                      {
                        label: parentRegion.name,
                        href: `/service-areas/${parentRegion.slug}/`,
                      },
                    ]
                  : []),
                { label: location.name },
              ]}
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E11D2E]/10 text-[#E11D2E]">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Phase {location.phase} coverage
                </p>
                <h2 className="text-lg font-extrabold text-[#0B1F3A]">
                  {phase?.title}
                </h2>
              </div>
            </div>
            <h3 className="mt-7 text-xl font-black text-[#0B1F3A]">
              Neighborhoods &amp; service corridors
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {location.corridors.map((corridor) => (
                <li key={corridor} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  {corridor}
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-3xl bg-[#0B1F3A] p-6 text-white shadow-lg sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-red-300">
              ZIP code coverage
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {location.zipCodes.map((zipCode) => (
                <span
                  key={zipCode}
                  className="rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm font-bold"
                >
                  {zipCode}
                </span>
              ))}
            </div>
            <div className="mt-8 border-t border-white/15 pt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-red-300">
                Local service focus
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {location.focus}
              </p>
            </div>
            <Link
              href="/contact#contact-form"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#E11D2E] px-5 py-3 text-sm font-extrabold text-white transition-colors hover:bg-[#C5162A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F3A]"
            >
              Request a service quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </aside>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-[#F4F7FB] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="font-extrabold text-[#0B1F3A]">
              Need hood or exhaust cleaning here?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Ask our team about scheduling and service availability.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/services/kitchen-hood-cleaning/"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1F3A] hover:border-[#E11D2E] hover:text-[#E11D2E]"
            >
              Hood cleaning service <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact#contact-form"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#071629]"
            >
              Contact us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <Link
          href={
            parentRegion
              ? `/service-areas/${parentRegion.slug}/`
              : "/service-areas/"
          }
          className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1F3A] hover:text-[#E11D2E]"
        >
          <ArrowLeft className="h-4 w-4" />
          {parentRegion
            ? `Back to ${parentRegion.name}`
            : "View all Massachusetts areas"}
        </Link>
      </div>
    </>
  );
}
