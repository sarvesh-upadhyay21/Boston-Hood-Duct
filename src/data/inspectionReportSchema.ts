export type ResponseOption = "Yes" | "No" | "N/A" | "";

export interface SectionAItem {
  id: string;
  label: string;
  options: ("Yes" | "No" | "N/A")[];
}

export const BHD_COMPANY_INFO = {
  name: "BOSTON HOOD & DUCT",
  address: "16 Stearns Rd",
  cityStateZip: "Wellesley, MA 02482",
  emergencyPhone: "(857) 800-0890",
  email: "service@bostonhoodandduct.com",
} as const;

export const SECTION_A_TOP_ITEMS: SectionAItem[] = [
  { id: "1", label: "1. Are the filters Clean?", options: ["Yes", "No", "N/A"] },
  {
    id: "2",
    label: "2. Are the precipitators/pollution control devices clean?",
    options: ["Yes", "No", "N/A"],
  },
];

export const SECTION_A_MAIN_ITEMS: SectionAItem[] = [
  {
    id: "6a",
    label: "6a. Is the on-site exhaust system diagram posted and accurate?",
    options: ["Yes", "No"],
  },
  {
    id: "6b",
    label:
      "6b. Did you clean or inspect entire system as specified in on-site exhaust system diagram? If no specify on page 2.",
    options: ["Yes", "No"],
  },
  {
    id: "7",
    label:
      "7. Has the Certificate of Performance been dated and placed in the immediate vicinity of the hood?",
    options: ["Yes", "No"],
  },
  {
    id: "8a",
    label: "8a. Are all filters in place and intact?",
    options: ["Yes", "No"],
  },
  {
    id: "8b",
    label: "8b. If wash system is main water valve in open position?",
    options: ["Yes", "No", "N/A"],
  },
  { id: "9", label: "9. Do fan(s) operate?", options: ["Yes", "No"] },
  {
    id: "10",
    label: "10. Have exhaust fan louvers been cleaned and checked?",
    options: ["Yes", "No", "N/A"],
  },
  { id: "11", label: "11. Were exhaust fan(s) cleaned?", options: ["Yes", "No"] },
  {
    id: "12",
    label:
      "12. Have exhaust fan belts and pulleys been inspected and in good working order?",
    options: ["Yes", "No"],
  },
  { id: "13", label: "13. Were grease cup(s) cleaned?", options: ["Yes", "No"] },
  {
    id: "14",
    label: "14. The system appears to be liquid tight?",
    options: ["Yes", "No"],
  },
  {
    id: "15",
    label: "15. Has horizontal duct(s) been cleaned or inspected?",
    options: ["Yes", "No"],
  },
  {
    id: "16",
    label: "16. Has the vertical duct(s) been cleaned or inspected?",
    options: ["Yes", "No", "N/A"],
  },
  {
    id: "17",
    label: "17. Are sufficient access panels provided?",
    options: ["Yes", "No", "N/A"],
  },
  {
    id: "18",
    label: "18. Does access panel(s) have proper signage?",
    options: ["Yes", "No"],
  },
  {
    id: "19",
    label: "19. Are all areas of exhaust system accessible?",
    options: ["Yes", "No"],
  },
  {
    id: "20",
    label: "20. Is hood and exhaust system free of obstructions?",
    options: ["Yes", "No"],
  },
  { id: "21", label: "21. Cleaning complied with NFPA 96.", options: ["Yes", "No"] },
];

export const DEFAULT_PHOTO_AREAS = [
  { area: "Hood Canopy & Baffle Filters", type: "Before" as const },
  { area: "Hood Canopy & Baffle Filters", type: "After" as const },
  { area: "Plenum & Grease Ductwork", type: "Before" as const },
  { area: "Plenum & Grease Ductwork", type: "After" as const },
  { area: "Rooftop Exhaust Fan", type: "Before" as const },
  { area: "Rooftop Exhaust Fan", type: "After" as const },
];
