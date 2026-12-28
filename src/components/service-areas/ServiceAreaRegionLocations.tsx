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
    <section aria-labelledby={`${region.slug}-sub-locations-heading`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3
          id={`${region.slug}-sub-locations-heading`}
          className="text-lg font-extrabold text-[#0B1F3A]"
        >
          Sub-locations
        </h3>
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-600">
          {locations.length} {locations.length === 1 ? "area" : "areas"}
        </span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((location) => (
          <ServiceAreaCard key={location.slug} location={location} />
        ))}
      </div>
    </section>
  );
}
