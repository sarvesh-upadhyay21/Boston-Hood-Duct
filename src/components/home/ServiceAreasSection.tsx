import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { serviceAreaRegions } from "@/data/serviceAreas";

const serviceAreaGroups = serviceAreaRegions.map((region) => ({
  name: region.name,
  description: region.description,
  href: `/service-areas/${region.slug}/`,
}));

export function ServiceAreasSection() {
  return (
    <section className="relative overflow-hidden bg-white py-20" id="service-areas">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionHeading
              title="Serving Boston, Greater Boston &amp;"
              highlightedText="Massachusetts Statewide"
              description="Explore local commercial kitchen hood cleaning, exhaust duct degreasing, and NFPA 96 inspection service areas."
            />
          </div>
          <div className="rounded-2xl border border-red-200/80 bg-red-50 p-5 lg:col-span-4">
            <span className="block text-xs font-bold uppercase tracking-wider text-[#B91C2B]">
              Direct Dispatch Hotline
            </span>
            <p className="mt-1 text-xs text-slate-700">
              Coordinate restaurant inspections and ventilation projects.
            </p>
            <a
              href="tel:+18578000890"
              className="mt-3 inline-flex items-center gap-2 text-sm font-extrabold text-[#0B1F3A] hover:text-[#E11D2E]"
            >
              <Phone className="h-4 w-4 text-[#E11D2E]" />
              Call +1 (857) 800-0890
            </a>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {serviceAreaGroups.map((group) => (
            <Link
              key={group.name}
              href={group.href}
              className="group rounded-2xl border border-slate-200 bg-[#F4F7FB] p-5 transition-all hover:-translate-y-1 hover:border-[#E11D2E]/40 hover:bg-white hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D2E] focus-visible:ring-offset-2"
            >
              <MapPin className="h-5 w-5 text-[#E11D2E]" aria-hidden="true" />
              <h3 className="mt-4 text-base font-extrabold text-[#0B1F3A] group-hover:text-[#E11D2E]">
                {group.name}
              </h3>
              <p className="mt-2 min-h-10 text-sm leading-relaxed text-slate-600">
                {group.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0B1F3A] group-hover:text-[#E11D2E]">
                Explore areas
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/service-areas/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-6 py-3.5 text-sm font-extrabold text-white transition-colors hover:bg-[#071629] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D2E] focus-visible:ring-offset-2"
          >
            View all locations
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
