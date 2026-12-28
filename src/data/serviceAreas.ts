export type ServiceAreaPhase = 1 | 2 | 3 | 4;

export interface ServiceAreaLocation {
  slug: string;
  name: string;
  phase: ServiceAreaPhase;
  type: "City" | "Neighborhood" | "Regional Hub";
  corridors: string[];
  zipCodes: string[];
  focus: string;
}

export interface ServiceAreaRegion {
  slug: string;
  name: string;
  description: string;
  locationSlugs: string[];
}

export const serviceAreaRegions: ServiceAreaRegion[] = [
  {
    slug: "boston-greater-boston",
    name: "Boston & Greater Boston",
    description:
      "Boston citywide and its neighborhoods, plus the surrounding Inner-Ring Greater Boston cities.",
    locationSlugs: [
      "boston",
      "boston-back-bay-south-end",
      "boston-seaport",
      "boston-north-end-charlestown",
      "boston-chinatown-fenway",
      "boston-allston-brighton",
      "boston-south-dorchester-east",
      "boston-jp-roxbury-hyde-park",
      "boston-west-roxbury-roslindale-mattapan",
      "cambridge",
      "somerville",
      "brookline",
      "newton",
      "quincy",
      "waltham",
      "watertown",
    ],
  },
  {
    slug: "metrowest-central-mass",
    name: "MetroWest & Central Massachusetts",
    description:
      "Service coverage from MetroWest communities through Worcester and Central Massachusetts.",
    locationSlugs: ["metrowest", "central-mass"],
  },
  {
    slug: "north-shore-merrimack-valley",
    name: "North Shore & Merrimack Valley",
    description:
      "Coastal North Shore communities and cities across the Merrimack Valley.",
    locationSlugs: ["north-shore", "merrimack-valley"],
  },
  {
    slug: "south-shore-southeastern-mass",
    name: "South Shore & Southeastern Massachusetts",
    description:
      "South Shore communities, Southeastern Massachusetts, and Cape Cod coverage.",
    locationSlugs: ["south-shore", "southeastern-mass"],
  },
  {
    slug: "western-massachusetts",
    name: "Western Massachusetts",
    description:
      "Commercial kitchen hood and exhaust cleaning across Western Massachusetts.",
    locationSlugs: ["western-mass"],
  },
];

export const serviceAreaPhases: {
  id: string;
  phase: ServiceAreaPhase;
  title: string;
  description: string;
}[] = [
  {
    id: "phase-1",
    phase: 1,
    title: "Boston High-Density Urban Core",
    description: "Boston citywide and its neighborhood service areas.",
  },
  {
    id: "phase-2",
    phase: 2,
    title: "Inner-Ring Greater Boston",
    description: "Nearby cities and towns across Greater Boston.",
  },
  {
    id: "phase-3",
    phase: 3,
    title: "MetroWest, North Shore & South Shore",
    description: "Regional service hubs across eastern Massachusetts.",
  },
  {
    id: "phase-4",
    phase: 4,
    title: "Central, Northeastern, Southeastern & Western Massachusetts",
    description: "Additional regional coverage throughout Massachusetts.",
  },
];

export const serviceAreaLocations: ServiceAreaLocation[] = [
  {
    slug: "boston",
    name: "Boston Citywide (Core)",
    phase: 1,
    type: "City",
    corridors: [
      "Downtown",
      "Financial District",
      "Faneuil Hall",
      "Government Center",
      "Beacon Hill",
      "West End",
      "Bay Village",
      "Leather District",
    ],
    zipCodes: ["02108", "02109", "02110", "02111", "02114", "02116"],
    focus:
      "Bare-metal vertical ductwork degreasing and inspection, rooftop exhaust fan cleaning and inspection, and NFPA 96 / 527 CMR 1.00 service labeling.",
  },
  {
    slug: "boston-back-bay-south-end",
    name: "Back Bay & South End",
    phase: 1,
    type: "Neighborhood",
    corridors: [
      "Newbury Street",
      "Boylston Street",
      "Copley Square",
      "Tremont Street",
      "Harrison Avenue",
      "Ink Block",
    ],
    zipCodes: ["02116", "02118"],
    focus:
      "Horizontal-run grease duct cleaning and inspection, rooftop fan cleaning and grease-runoff inspection, and multi-tenant historic building access coordination.",
  },
  {
    slug: "boston-seaport",
    name: "Seaport & Fort Point",
    phase: 1,
    type: "Neighborhood",
    corridors: [
      "Seaport Boulevard",
      "Northern Avenue",
      "Congress Street",
      "Fort Point",
      "Fan Pier",
    ],
    zipCodes: ["02210"],
    focus:
      "High-volume waterfront kitchen degreasing, Pollution Control Unit (PCU) cell cleaning and inspection, and rooftop upblast / utility-set fan cleaning and belt inspection.",
  },
  {
    slug: "boston-north-end-charlestown",
    name: "North End & Charlestown",
    phase: 1,
    type: "Neighborhood",
    corridors: [
      "Hanover Street",
      "Salem Street",
      "Commercial Street",
      "Main Street",
      "Navy Yard",
      "Hood Park",
    ],
    zipCodes: ["02113", "02129"],
    focus:
      "Spark-arrestor filter cleaning and inspection, vertical riser cleaning and inspection for historic masonry chimneys, and tight-alley overnight staging.",
  },
  {
    slug: "boston-chinatown-fenway",
    name: "Chinatown, Theater District, Fenway-Kenmore & Longwood",
    phase: 1,
    type: "Neighborhood",
    corridors: [
      "Kneeland Street",
      "Tyler Street",
      "Kingston Street",
      "Boylston Street",
      "Brookline Avenue",
      "Longwood Medical Area",
    ],
    zipCodes: ["02111", "02115", "02215"],
    focus:
      "High-BTU wok and grill exhaust degreasing, baffle filter cleaning, and institutional / hospital dining inspection documentation.",
  },
  {
    slug: "boston-allston-brighton",
    name: "Allston & Brighton",
    phase: 1,
    type: "Neighborhood",
    corridors: [
      "Brighton Avenue",
      "Harvard Avenue",
      "Commonwealth Avenue",
      "Washington Street",
      "Boston Landing",
      "Oak Square",
    ],
    zipCodes: ["02134", "02135"],
    focus:
      "Fire-damper inspections and duct cleaning, plus commercial kitchen make-up air cleaning and inspection for high-turnover dining corridors.",
  },
  {
    slug: "boston-south-dorchester-east",
    name: "South Boston, Dorchester & East Boston",
    phase: 1,
    type: "Neighborhood",
    corridors: [
      "East and West Broadway",
      "Dorchester Avenue",
      "Fields Corner",
      "Adams Village",
      "Meridian Street",
      "Maverick Square",
      "Orient Heights",
    ],
    zipCodes: ["02121", "02122", "02124", "02125", "02127", "02128"],
    focus:
      "Rooftop grease-trap catch basin cleaning and inspection, hood degreasing, and BFD inspection readiness. Boston Harbor Islands coverage is limited / seasonal; Logan Airport terminals are under Massport Fire Rescue jurisdiction.",
  },
  {
    slug: "boston-jp-roxbury-hyde-park",
    name: "Jamaica Plain, Roxbury, Mission Hill & Hyde Park",
    phase: 1,
    type: "Neighborhood",
    corridors: [
      "Centre Street",
      "Nubian Square",
      "Newmarket Square",
      "Mission Hill",
      "Tremont Street",
      "Huntington Avenue",
      "Brigham Circle",
      "Cleary Square",
      "Readville",
    ],
    zipCodes: ["02119", "02120", "02130", "02136"],
    focus:
      "Multi-hood facility cleaning, commissary / food-processing exhaust degreasing, and NFPA 96 documentation.",
  },
  {
    slug: "boston-west-roxbury-roslindale-mattapan",
    name: "West Roxbury, Roslindale & Mattapan",
    phase: 1,
    type: "Neighborhood",
    corridors: [
      "Centre Street",
      "VFW Parkway",
      "Roslindale Square / Village",
      "Washington Street",
      "Mattapan Square",
      "Blue Hill Avenue",
      "River Street",
    ],
    zipCodes: ["02126", "02131", "02132"],
    focus:
      "NFPA 96 kitchen canopy scraping and hot-water pressure washing, horizontal / vertical duct cleaning and inspection, rooftop fan cleaning, baffle filter degreasing, and BFD-compliant service decals.",
  },
  {
    slug: "cambridge",
    name: "Cambridge, MA",
    phase: 2,
    type: "City",
    corridors: [
      "Harvard Square",
      "Kendall Square",
      "Central Square",
      "Porter Square",
      "Inman Square",
    ],
    zipCodes: ["02138", "02139", "02140", "02141", "02142"],
    focus:
      "Pollution Control Unit (PCU) cleaning and inspection for lab and campus dining hoods.",
  },
  {
    slug: "somerville",
    name: "Somerville, MA",
    phase: 2,
    type: "City",
    corridors: ["Davis Square", "Assembly Row", "Union Square", "Ball Square"],
    zipCodes: ["02143", "02144", "02145"],
    focus:
      "Historic mixed-use building duct cleaning and inspection, plus rooftop exhaust fan cleaning and inspection.",
  },
  {
    slug: "brookline",
    name: "Brookline, MA",
    phase: 2,
    type: "City",
    corridors: [
      "Coolidge Corner",
      "Brookline Village",
      "Washington Square",
      "Chestnut Hill",
    ],
    zipCodes: ["02445", "02446", "02467"],
    focus:
      "Rooftop exhaust fan cleaning and inspection, exhaust duct cleaning, and NFPA 96 access inspection.",
  },
  {
    slug: "newton",
    name: "Newton, MA",
    phase: 2,
    type: "City",
    corridors: [
      "Newton Centre",
      "Newtonville",
      "West Newton",
      "Chestnut Hill",
      "Needham Street",
    ],
    zipCodes: ["02458–02468"],
    focus: "Long-run horizontal duct scraping, cleaning, and inspection.",
  },
  {
    slug: "quincy",
    name: "Quincy, MA",
    phase: 2,
    type: "City",
    corridors: [
      "Quincy Center",
      "Hancock Street",
      "Wollaston",
      "North Quincy",
      "Marina Bay",
    ],
    zipCodes: ["02169", "02170", "02171"],
    focus:
      "High-volume Asian and coastal restaurant exhaust cleaning and inspection.",
  },
  {
    slug: "waltham",
    name: "Waltham, MA",
    phase: 2,
    type: "City",
    corridors: ["Moody Street Restaurant Row", "Main Street", "Route 128"],
    zipCodes: ["02451", "02452", "02453"],
    focus: "Ductwork cleaning and integrity inspection.",
  },
  {
    slug: "watertown",
    name: "Watertown, MA",
    phase: 2,
    type: "City",
    corridors: [
      "Arsenal Yards",
      "Watertown Square",
      "Mount Auburn Street",
      "Coolidge Square",
    ],
    zipCodes: ["02472"],
    focus: "Rooftop fan cleaning and inspection, and baffle filter cleaning.",
  },
  {
    slug: "metrowest",
    name: "MetroWest Massachusetts",
    phase: 3,
    type: "Regional Hub",
    corridors: [
      "Framingham",
      "Natick",
      "Wellesley",
      "Needham",
      "Marlborough",
      "Dedham",
    ],
    zipCodes: [
      "01701",
      "01702",
      "01752",
      "01760",
      "02026",
      "02481",
      "02482",
      "02492",
      "02494",
    ],
    focus:
      "Long horizontal-run duct cleaning and NFPA 96 inspection, plus rooftop fan degreasing and inspection.",
  },
  {
    slug: "north-shore",
    name: "North Shore Massachusetts",
    phase: 3,
    type: "Regional Hub",
    corridors: [
      "Salem",
      "Peabody",
      "Beverly",
      "Lynn",
      "Medford",
      "Malden",
      "Everett",
      "Chelsea",
      "Revere",
      "Burlington",
      "Woburn",
    ],
    zipCodes: [
      "01801",
      "01803",
      "01901–01905",
      "01915",
      "01960",
      "01970",
      "02148–02151",
      "02155",
    ],
    focus:
      "Commercial kitchen hood and exhaust cleaning for coastal and commuter-corridor communities.",
  },
  {
    slug: "south-shore",
    name: "South Shore Massachusetts",
    phase: 3,
    type: "Regional Hub",
    corridors: [
      "Braintree",
      "Weymouth",
      "Hingham",
      "Norwood",
      "Randolph",
      "Brockton",
    ],
    zipCodes: [
      "02043",
      "02062",
      "02184",
      "02188–02191",
      "02301",
      "02302",
      "02368",
    ],
    focus: "Rooftop fan cleaning and inspection, and NFPA 96 degreasing.",
  },
  {
    slug: "central-mass",
    name: "Central Massachusetts",
    phase: 4,
    type: "Regional Hub",
    corridors: [
      "Worcester",
      "Shrewsbury",
      "Leominster",
      "Fitchburg",
      "Westborough",
    ],
    zipCodes: [
      "01420",
      "01453",
      "01545",
      "01581",
      "01602–01610",
    ],
    focus: "Extended riser duct cleaning and NFPA 96 inspection.",
  },
  {
    slug: "merrimack-valley",
    name: "Merrimack Valley & Northeastern MA",
    phase: 4,
    type: "Regional Hub",
    corridors: ["Lowell", "Lawrence", "Andover", "Haverhill", "Chelmsford"],
    zipCodes: [
      "01810",
      "01824",
      "01830–01835",
      "01840–01843",
      "01850–01854",
    ],
    focus:
      "NFPA 96 cleanout access inspection and rooftop industrial blower cleaning and inspection.",
  },
  {
    slug: "southeastern-mass",
    name: "Southeastern MA & Cape Cod",
    phase: 4,
    type: "Regional Hub",
    corridors: [
      "New Bedford",
      "Fall River",
      "Taunton",
      "Plymouth",
      "Hyannis / Barnstable",
    ],
    zipCodes: [
      "02360",
      "02601",
      "02720–02724",
      "02740–02746",
      "02780",
    ],
    focus:
      "Commercial seafood, restaurant, and hospitality exhaust cleaning and inspection.",
  },
  {
    slug: "western-mass",
    name: "Western Massachusetts",
    phase: 4,
    type: "Regional Hub",
    corridors: ["Springfield", "Northampton", "Amherst", "Pittsfield"],
    zipCodes: ["01002", "01060", "01103–01119", "01201"],
    focus:
      "Rooftop fan cleaning and mechanical inspections, with NFPA 96 documentation.",
  },
];

export function getServiceAreaLocation(slug: string) {
  return serviceAreaLocations.find((location) => location.slug === slug);
}

export function getServiceAreaRegion(slug: string) {
  return serviceAreaRegions.find((region) => region.slug === slug);
}

export function getServiceAreaRegionLocations(regionSlug: string) {
  const region = getServiceAreaRegion(regionSlug);
  if (!region) return [];

  return region.locationSlugs.map((slug) => {
    const location = getServiceAreaLocation(slug);
    if (!location) {
      throw new Error(
        `Service area region "${regionSlug}" references unknown location "${slug}".`
      );
    }

    return location;
  });
}
