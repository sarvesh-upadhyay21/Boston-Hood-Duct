import type { Metadata } from "next";
import { ClipboardCheck, ShieldCheck } from "lucide-react";
import { InspectionReportForm } from "@/components/forms/InspectionReportForm";

export const metadata: Metadata = {
  title: {
    absolute:
      "Boston Hood Cleaning and Inspection Report | Boston Hood & Duct",
  },
  description:
    "Digital 3-page Boston Fire Department commercial hood cleaning, inspection, deficiency report, and before/after photo documentation form.",
  alternates: {
    canonical: "https://bostonhoodandduct.com/inspection-report/",
  },
};

export default function InspectionReportPage() {
  return (
    <div className="min-h-screen bg-[#F4F7FB] pb-16 pt-28 sm:pt-36 lg:pt-40 print:bg-white print:p-0">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 print:max-w-none print:px-0">
        {/* Page Header (hidden when printing 3-page report) */}
        <div className="mb-6 rounded-3xl border border-blue-200/70 bg-gradient-to-br from-[#F8FBFF] via-[#EDF5FF] to-[#DCEBFF] p-5 shadow-sm sm:p-7 print:hidden">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/20 bg-white/90 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#E11D2E]">
                <ClipboardCheck className="h-3.5 w-3.5" />
                <span>Digital Auto-Form · BFD August 2010 Format</span>
              </div>
              <h1 className="mt-2.5 text-xl font-black tracking-tight text-[#0B1F3A] sm:text-2xl lg:text-3xl">
                BOSTON HOOD CLEANING AND INSPECTION REPORT
              </h1>
              <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-600 sm:text-sm">
                Complete Page 1 (Section A &amp; Signatures), Page 2 (Deficiency
                Report), and Page 3 (6–8 Before &amp; After Photos). Submitting
                automatically emails copies to the client and Boston Hood &amp;
                Duct.
              </p>
            </div>
            <div className="hidden shrink-0 items-center gap-2 rounded-2xl border border-white bg-white/90 px-4 py-2.5 text-xs font-bold text-[#0B1F3A] shadow-xs lg:inline-flex">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>NFPA 96 · 527 CMR 1.00</span>
            </div>
          </div>
        </div>

        <InspectionReportForm />
      </div>
    </div>
  );
}
