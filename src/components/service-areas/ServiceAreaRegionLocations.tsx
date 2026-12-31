import { ServiceAreaCard } from "@/components/service-areas/ServiceAreaCard";
import {
  getServiceAreaRegionLocations,
  type ServiceAreaRegion,
} from "@/data/serviceAreas";

export function ServiceAreaRegionLocations({
  region,
}: {
  region: ServiceAreaRegion;
}) {
  const locations = getServiceAreaRegionLocations(region.slug);

  return (
    <section
      aria-labelledby={`${region.slug}-sub-locations-heading`}
      className="space-y-10"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3
          id={`${region.slug}-sub-locations-heading`}
          className="text-lg font-extrabold text-[#0B1F3A]"
        >
          High-volume areas
        </h3>
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-600">
          {locations.length} {locations.length === 1 ? "location" : "locations"}
        </span>
      </div>
      {locations.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((location) => (
            <ServiceAreaCard key={location.slug} location={location} />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
          This region has no 100+ establishment areas; see the ZIP-code list below.
        </p>
      )}

      {region.compactLocations.length > 0 && (
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h4 className="text-base font-extrabold text-[#0B1F3A]">
              Other locations
            </h4>
            <span className="text-xs font-bold text-slate-500">
              ZIP code coverage
            </span>
          </div>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {region.compactLocations.map((location) => (
              <li
                key={location.name}
                className="flex items-start gap-2 border-b border-slate-100 pb-3 text-sm"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFF0F1] text-[#E11D2E]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
                </span>
                <span>
                  <span className="font-bold text-[#0B1F3A]">
                    {location.name}
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-slate-500">
                    ZIP {location.zipCodes.join(", ")}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
