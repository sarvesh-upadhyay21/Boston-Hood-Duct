import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { serviceAreaRegions } from "@/data/serviceAreas";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Areas We Serve in Massachusetts | Boston Hood & Duct",
  description:
    "Find commercial kitchen hood and exhaust cleaning, NFPA 96 inspections, and ventilation services in Boston, Greater Boston, and across Massachusetts.",
  alternates: {
    canonical: "https://bostonhoodandduct.com/service-areas/",
  },
};

export default function ServiceAreasPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-blue-200/50 bg-gradient-to-br from-[#F8FBFF] via-[#EDF5FF] to-[#DCEBFF] pb-14 pt-36 sm:pb-20 sm:pt-44">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#0B1F3A]">
            <ShieldCheck className="h-4 w-4 text-[#E11D2E]" />
            Boston · Greater Boston · Massachusetts
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight tracking-tight text-[#0B1F3A] sm:text-5xl">
            Commercial Kitchen Hood &amp; Exhaust Cleaning Areas We Serve in
            Massachusetts
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Boston Hood &amp; Duct provides commercial kitchen hood cleaning,
            exhaust duct degreasing, and NFPA 96 / 527 CMR 1.00 inspection
            documentation across Boston, Greater Boston, and statewide
            Massachusetts. Our crews coordinate overnight service around active
            restaurant, hotel, healthcare, and institutional kitchen schedules.
          </p>
          <Link
            href="#main-regions"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#E11D2E] px-5 py-3 font-bold text-white transition-colors hover:bg-[#B91C2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-2"
          >
            Explore all 19 areas
            <ArrowRight className="h-4 w-4" />
          </Link>
          <div className="mt-8">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Areas We Serve" },
              ]}
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <section
          id="main-regions"
          aria-labelledby="main-regions-heading"
          className="scroll-mt-28"
        >
          <div className="mb-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#E11D2E]">
              Coverage regions
            </p>
            <h2
              id="main-regions-heading"
              className="mt-2 text-2xl font-black text-[#0B1F3A] sm:text-3xl"
            >
              Choose one of our 19 Massachusetts areas
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Select a region to see its high-volume locations and ZIP-code
              coverage.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {serviceAreaRegions.map((region) => (
              <Link
                key={region.slug}
                href={`/service-areas/${region.slug}/`}
                className="group flex min-h-56 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#E11D2E]/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D2E] focus-visible:ring-offset-2"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0F1] text-[#E11D2E] transition-colors group-hover:bg-[#E11D2E] group-hover:text-white">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-extrabold leading-snug text-[#0B1F3A] transition-colors group-hover:text-[#E11D2E]">
                  {region.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {region.description}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <span className="text-xs font-semibold text-slate-500">
                    {region.locationSlugs.length}{" "}
                    {region.locationSlugs.length === 1
                      ? "sub-location"
                      : "sub-locations"}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-[#E11D2E] transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
