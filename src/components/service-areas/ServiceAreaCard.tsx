import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { ServiceAreaLocation } from "@/data/serviceAreas";

export function ServiceAreaCard({
  location,
}: {
  location: ServiceAreaLocation;
}) {
  const count = location.foodServiceCount;
  const showCount = count !== null && Number.parseInt(count, 10) >= 100;

  return (
    <Link
      href={`/service-areas/${location.slug}/`}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-[#E11D2E]/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D2E] focus-visible:ring-offset-2"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1F3A] text-white transition-colors group-hover:bg-[#E11D2E]">
          <MapPin className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">
          {location.type}
        </span>
      </div>

      <h3 className="mt-4 text-base font-extrabold leading-snug text-[#0B1F3A] transition-colors group-hover:text-[#E11D2E]">
        {location.name}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
        {location.corridors.slice(0, 4).join(" · ")}
      </p>

      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <div className="text-xs font-semibold text-slate-500">
          {showCount && (
            <span className="block">
              {count}{/^\d+$/.test(count) ? "+" : ""} establishments
            </span>
          )}
          <span className="mt-1 block">
            {location.zipCodes.length ? "ZIP " + location.zipCodes.join(", ") : "All Boston ZIP codes"}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0B1F3A] group-hover:text-[#E11D2E]">
          View area
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
