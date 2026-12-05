"use client";

import React, { useState, useMemo } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  ImagePlus,
  Mail,
  Plus,
  Printer,
  Send,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import {
  BHD_COMPANY_INFO,
  DEFAULT_PHOTO_AREAS,
  ResponseOption,
  SECTION_A_MAIN_ITEMS,
  SECTION_A_TOP_ITEMS,
  SectionAItem,
} from "@/data/inspectionReportSchema";
import { SignaturePad } from "@/components/forms/SignaturePad";
import { InspectionReportPrintView } from "@/components/forms/InspectionReportPrintView";
import { Button } from "@/components/ui/Button";

interface DeficiencyRow {
  sectionItem: string;
  description: string;
}

interface PhotoSlot {
  id: string;
  type: "Before" | "After";
  area: string;
  dataUrl: string;
  fileName: string;
}

const COOKING_TYPES = ["Solid Fuel", "Wok", "Charbroil", "Other"] as const;

async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("Invalid image format."));
      img.onload = () => {
        const maxDim = 1200;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas unavailable."));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function InspectionReportForm() {
  const [activePage, setActivePage] = useState<1 | 2 | 3>(1);

  // Business / Client Info
  const [businessName, setBusinessName] = useState("");
  const [businessAddress, setBusinessAddress] = useState("");
  const [businessCityState, setBusinessCityState] = useState("");
  const [businessPhone, setBusinessPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");

  // Technician Info
  const [techName, setTechName] = useState("");
  const [techSignature, setTechSignature] = useState("");
  const [reportDate, setReportDate] = useState(getTodayDateString);
  const [bfdRegNumber, setBfdRegNumber] = useState("");
  const [bfdExpDate, setBfdExpDate] = useState("");

  // Section A Responses & Comments
  const [responses, setResponses] = useState<Record<string, ResponseOption>>({});
  const [comments, setComments] = useState<Record<string, string>>({});

  // Special Section A fields (Items 3, 4, 5, 22)
  const [greaseHorizontal, setGreaseHorizontal] = useState<ResponseOption>("");
  const [greaseVertical, setGreaseVertical] = useState<ResponseOption>("");
  const [greaseHood, setGreaseHood] = useState<ResponseOption>("");
  const [greaseFan, setGreaseFan] = useState<ResponseOption>("");
  const [lastServiceDate, setLastServiceDate] = useState("");
  const [lastServiceCompany, setLastServiceCompany] = useState("");
  const [lastServiceNotAvailable, setLastServiceNotAvailable] = useState(false);

  const [cookingTypes, setCookingTypes] = useState<string[]>([]);
  const [cookingOtherText, setCookingOtherText] = useState("");

  // Owner Rep Footer
  const [ownerRepName, setOwnerRepName] = useState("");
  const [ownerRepDate, setOwnerRepDate] = useState(getTodayDateString);
  const [ownerRepSignature, setOwnerRepSignature] = useState("");

  // Page 2: Deficiency Report
  const [additionalComments, setAdditionalComments] = useState("");
  const [deficiencies, setDeficiencies] = useState<DeficiencyRow[]>([
    { sectionItem: "", description: "" },
    { sectionItem: "", description: "" },
    { sectionItem: "", description: "" },
    { sectionItem: "", description: "" },
  ]);

  // Page 3: Before & After Photos (6 to 8 slots)
  const [photos, setPhotos] = useState<PhotoSlot[]>(() =>
    DEFAULT_PHOTO_AREAS.map((item, idx) => ({
      id: `slot-${idx + 1}`,
      type: item.type,
      area: item.area,
      dataUrl: "",
      fileName: "",
    }))
  );

  // Submission & Validation State
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const clearError = (key: string) => {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const noItems = useMemo(() => {
    const flagged: { id: string; label: string }[] = [];
    const allItems = [...SECTION_A_TOP_ITEMS, ...SECTION_A_MAIN_ITEMS];
    allItems.forEach((item) => {
      if (responses[item.id] === "No") {
        flagged.push({ id: item.id, label: item.label });
      }
    });
    if (greaseHorizontal === "No") {
      flagged.push({
        id: "3a",
        label: "3a. Horizontal grease load >= 2000 microns",
      });
    }
    if (greaseVertical === "No") {
      flagged.push({
        id: "3b",
        label: "3b. Vertical grease load >= 2000 microns",
      });
    }
    if (greaseHood === "No") {
      flagged.push({
        id: "3c",
        label: "3c. Hood grease load >= 2000 microns",
      });
    }
    if (greaseFan === "No") {
      flagged.push({
        id: "4",
        label: "4. Fan grease load >= 3175 microns",
      });
    }
    return flagged;
  }, [responses, greaseHorizontal, greaseVertical, greaseHood, greaseFan]);

  const uploadedPhotoCount = useMemo(
    () => photos.filter((p) => Boolean(p.dataUrl)).length,
    [photos]
  );

  const setItemResponse = (id: string, value: ResponseOption) => {
    setResponses((prev) => ({
      ...prev,
      [id]: prev[id] === value ? "" : value,
    }));
  };

  const setItemComment = (id: string, value: string) => {
    setComments((prev) => ({ ...prev, [id]: value }));
  };

  const toggleCookingType = (type: string) => {
    setCookingTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const syncNoItemsToDeficiencies = () => {
    if (noItems.length === 0) return;
    setDeficiencies((prev) => {
      const existing = prev.filter((r) => r.sectionItem.trim() || r.description.trim());
      const existingIds = new Set(existing.map((r) => r.sectionItem.trim()));
      const additions: DeficiencyRow[] = noItems
        .filter((item) => !existingIds.has(item.id))
        .map((item) => ({
          sectionItem: item.id,
          description: `Deficiency noted for ${item.label.replace(/^\d+[a-z]?\.\s*/, "")}`,
        }));
      const merged = [...existing, ...additions];
      while (merged.length < 4) {
        merged.push({ sectionItem: "", description: "" });
      }
      return merged;
    });
  };

  const addDeficiencyRow = () => {
    setDeficiencies((prev) => [...prev, { sectionItem: "", description: "" }]);
  };

  const updateDeficiencyRow = (
    index: number,
    field: keyof DeficiencyRow,
    value: string
  ) => {
    setDeficiencies((prev) =>
      prev.map((row, idx) => (idx === index ? { ...row, [field]: value } : row))
    );
  };

  const removeDeficiencyRow = (index: number) => {
    setDeficiencies((prev) =>
      prev.length <= 1 ? prev : prev.filter((_, idx) => idx !== index)
    );
  };

  const handlePhotoUpload = async (
    slotId: string,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setPhotos((prev) =>
        prev.map((slot) =>
          slot.id === slotId
            ? { ...slot, dataUrl: compressed, fileName: file.name }
            : slot
        )
      );
      setSubmitError(null);
    } catch {
      setSubmitError("Could not process one of the selected photos. Please try another image.");
    }
  };

  const clearPhotoSlot = (slotId: string) => {
    setPhotos((prev) =>
      prev.map((slot) =>
        slot.id === slotId ? { ...slot, dataUrl: "", fileName: "" } : slot
      )
    );
  };

  const updatePhotoMeta = (
    slotId: string,
    field: "area" | "type",
    value: string
  ) => {
    setPhotos((prev) =>
      prev.map((slot) => (slot.id === slotId ? { ...slot, [field]: value } : slot))
    );
  };

  const addPhotoPair = () => {
    if (photos.length >= 8) return;
    const nextIndex = photos.length + 1;
    setPhotos((prev) => [
      ...prev,
      {
        id: `slot-${nextIndex}`,
        type: "Before",
        area: "Additional Exhaust / Duct Area",
        dataUrl: "",
        fileName: "",
      },
      {
        id: `slot-${nextIndex + 1}`,
        type: "After",
        area: "Additional Exhaust / Duct Area",
        dataUrl: "",
        fileName: "",
      },
    ]);
  };

  const validatePage1 = (): Record<string, string> => {
    const next: Record<string, string> = {};
    if (!businessName.trim()) next.businessName = "Business Name is required.";
    if (!businessAddress.trim()) next.businessAddress = "Address is required.";
    if (!businessCityState.trim()) next.businessCityState = "City & State is required.";
    if (!businessPhone.trim()) next.businessPhone = "Business Phone is required.";
    if (!clientEmail.trim()) {
      next.clientEmail = "Client Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail.trim())) {
      next.clientEmail = "Enter a valid Client Email address.";
    }
    if (!techName.trim()) next.techName = "Tech Name is required.";
    if (!reportDate.trim()) next.reportDate = "Date is required.";
    if (!techSignature) next.techSignature = "Tech Signature is required.";

    SECTION_A_TOP_ITEMS.forEach((item) => {
      if (!responses[item.id]) next[`item_${item.id}`] = "Required";
    });
    if (!greaseHorizontal) next.item_3a = "Required";
    if (!greaseVertical) next.item_3b = "Required";
    if (!greaseHood) next.item_3c = "Required";
    if (!greaseFan) next.item_4 = "Required";
    if (!lastServiceNotAvailable && !lastServiceDate.trim()) {
      next.item_5 = "Select date or check Not Available.";
    }
    SECTION_A_MAIN_ITEMS.forEach((item) => {
      if (!responses[item.id]) next[`item_${item.id}`] = "Required";
    });
    if (cookingTypes.length === 0) {
      next.item_22 = "Select at least one cooking system.";
    } else if (cookingTypes.includes("Other") && !cookingOtherText.trim()) {
      next.item_22_other = "Please specify other cooking system.";
    }

    if (!ownerRepName.trim()) next.ownerRepName = "Owner Rep Name is required.";
    if (!ownerRepDate.trim()) next.ownerRepDate = "Owner Rep Date is required.";
    if (!ownerRepSignature) next.ownerRepSignature = "Owner Rep Signature is required.";
    return next;
  };

  const validatePage2 = (): Record<string, string> => {
    const next: Record<string, string> = {};
    if (noItems.length > 0) {
      const hasValidDeficiency = deficiencies.some(
        (d) => d.sectionItem.trim() && d.description.trim()
      );
      if (!hasValidDeficiency) {
        next.deficiencies = `Since ${noItems.length} item(s) were marked NO, enter at least one Section / Item # and Description of Deficiency.`;
      }
    }
    return next;
  };

  const validatePage3 = (): Record<string, string> => {
    const next: Record<string, string> = {};
    if (uploadedPhotoCount < 6) {
      next.photos = `Please upload at least 6 Before & After photos (${uploadedPhotoCount}/6 uploaded).`;
    }
    return next;
  };

  const goToPage = (page: 1 | 2 | 3) => {
    if (page > activePage) {
      if (activePage === 1) {
        const p1Errors = validatePage1();
        if (Object.keys(p1Errors).length > 0) {
          setErrors(p1Errors);
          setSubmitError(
            `Please complete all required fields (*) on Page 1 (${Object.keys(p1Errors).length} remaining).`
          );
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
      }
      if (activePage === 2 && page === 3) {
        const p2Errors = validatePage2();
        if (Object.keys(p2Errors).length > 0) {
          setErrors(p2Errors);
          setSubmitError(p2Errors.deficiencies);
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
      }
    }

    setSubmitError(null);
    setErrors({});
    if (page === 2 && noItems.length > 0) {
      const hasAnyFilled = deficiencies.some(
        (d) => d.sectionItem.trim() || d.description.trim()
      );
      if (!hasAnyFilled) {
        syncNoItemsToDeficiencies();
      }
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const p1Errors = validatePage1();
    if (Object.keys(p1Errors).length > 0) {
      setErrors(p1Errors);
      setSubmitError(
        `Please complete all required fields (*) on Page 1 (${Object.keys(p1Errors).length} remaining).`
      );
      setActivePage(1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const p2Errors = validatePage2();
    if (Object.keys(p2Errors).length > 0) {
      setErrors(p2Errors);
      setSubmitError(p2Errors.deficiencies);
      setActivePage(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const p3Errors = validatePage3();
    if (Object.keys(p3Errors).length > 0) {
      setErrors(p3Errors);
      setSubmitError(p3Errors.photos);
      setActivePage(3);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setErrors({});

    setIsSubmitting(true);
    try {
      const payload = {
        companyInfo: BHD_COMPANY_INFO,
        client: {
          businessName,
          address: businessAddress,
          cityState: businessCityState,
          phone: businessPhone,
          email: clientEmail,
        },
        technician: {
          name: techName,
          signature: techSignature,
          date: reportDate,
          bfdRegNumber,
          bfdExpDate,
        },
        sectionA: {
          responses,
          comments,
          greaseLoad: {
            horizontal: greaseHorizontal,
            vertical: greaseVertical,
            hood: greaseHood,
            fan: greaseFan,
          },
          lastService: {
            date: lastServiceDate,
            companyName: lastServiceCompany,
            notAvailable: lastServiceNotAvailable,
          },
          cookingTypes,
          cookingOtherText,
        },
        ownerRep: {
          name: ownerRepName,
          date: ownerRepDate,
          signature: ownerRepSignature,
        },
        deficiencyReport: {
          additionalComments,
          items: deficiencies.filter(
            (row) => row.sectionItem.trim() || row.description.trim()
          ),
        },
        photos: photos
          .filter((p) => Boolean(p.dataUrl))
          .map((p) => ({
            type: p.type,
            area: p.area,
            dataUrl: p.dataUrl,
          })),
      };

      const res = await fetch("/api/inspection-report.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await res.json()) as {
        success?: boolean;
        referenceId?: string;
        message?: string;
      };

      if (!res.ok || !result.success || !result.referenceId) {
        throw new Error(
          result.message ||
            "Could not send the report email. You can still print or save a PDF copy using the Print button."
        );
      }

      setReferenceId(result.referenceId);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to submit report right now. Please try again or use Print / Save PDF."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderHeaderBox = () => (
    <div className="rounded-2xl border-2 border-[#0B1F3A] bg-white p-4 sm:p-5">
      <div className="mb-4 flex flex-col items-center justify-between gap-2 border-b border-slate-300 pb-3 text-center sm:flex-row sm:text-left">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#E11D2E]">
            Boston Fire Department Official Format
          </p>
          <h2 className="text-base font-black leading-tight text-[#0B1F3A] sm:text-lg">
            Cleaning and Inspection of Commercial Hood and Ventilation System &amp;
            Deficiency Report
          </h2>
        </div>
        <span className="shrink-0 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
          August 2010
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: Client Business Info */}
        <div className="space-y-2.5 rounded-xl border border-slate-300 bg-slate-50/70 p-3.5 lg:col-span-4">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B1F3A]">
            Client / Business Information
          </p>
          <div className="grid grid-cols-1 gap-2">
            <div>
              <label className="mb-0.5 block text-[10px] font-bold text-slate-600">
                Business Name <span className="text-[#E11D2E]">*</span>
              </label>
              <input
                type="text"
                placeholder="Business Name"
                value={businessName}
                onChange={(e) => {
                  setBusinessName(e.target.value);
                  clearError("businessName");
                }}
                className={`w-full rounded-lg border bg-white px-3 py-1.5 text-xs font-medium text-slate-900 focus:border-[#0B1F3A] focus:outline-none ${
                  errors.businessName ? "border-[#E11D2E]" : "border-slate-300"
                }`}
              />
              {errors.businessName && (
                <p className="mt-0.5 text-[10px] font-semibold text-[#E11D2E]">
                  {errors.businessName}
                </p>
              )}
            </div>
            <div>
              <label className="mb-0.5 block text-[10px] font-bold text-slate-600">
                Address <span className="text-[#E11D2E]">*</span>
              </label>
              <input
                type="text"
                placeholder="Street Address"
                value={businessAddress}
                onChange={(e) => {
                  setBusinessAddress(e.target.value);
                  clearError("businessAddress");
                }}
                className={`w-full rounded-lg border bg-white px-3 py-1.5 text-xs font-medium text-slate-900 focus:border-[#0B1F3A] focus:outline-none ${
                  errors.businessAddress ? "border-[#E11D2E]" : "border-slate-300"
                }`}
              />
              {errors.businessAddress && (
                <p className="mt-0.5 text-[10px] font-semibold text-[#E11D2E]">
                  {errors.businessAddress}
                </p>
              )}
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div>
                <label className="mb-0.5 block text-[10px] font-bold text-slate-600">
                  City &amp; State <span className="text-[#E11D2E]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="City & State"
                  value={businessCityState}
                  onChange={(e) => {
                    setBusinessCityState(e.target.value);
                    clearError("businessCityState");
                  }}
                  className={`w-full rounded-lg border bg-white px-3 py-1.5 text-xs font-medium text-slate-900 focus:border-[#0B1F3A] focus:outline-none ${
                    errors.businessCityState ? "border-[#E11D2E]" : "border-slate-300"
                  }`}
                />
                {errors.businessCityState && (
                  <p className="mt-0.5 text-[10px] font-semibold text-[#E11D2E]">
                    {errors.businessCityState}
                  </p>
                )}
              </div>
              <div>
                <label className="mb-0.5 block text-[10px] font-bold text-slate-600">
                  Business Phone <span className="text-[#E11D2E]">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="Business Phone"
                  value={businessPhone}
                  onChange={(e) => {
                    setBusinessPhone(e.target.value);
                    clearError("businessPhone");
                  }}
                  className={`w-full rounded-lg border bg-white px-3 py-1.5 text-xs font-medium text-slate-900 focus:border-[#0B1F3A] focus:outline-none ${
                    errors.businessPhone ? "border-[#E11D2E]" : "border-slate-300"
                  }`}
                />
                {errors.businessPhone && (
                  <p className="mt-0.5 text-[10px] font-semibold text-[#E11D2E]">
                    {errors.businessPhone}
                  </p>
                )}
              </div>
            </div>
            <div>
              <label className="mb-0.5 block text-[10px] font-bold text-slate-600">
                Client Email (for report copy) <span className="text-[#E11D2E]">*</span>
              </label>
              <input
                type="email"
                placeholder="client@restaurant.com"
                value={clientEmail}
                onChange={(e) => {
                  setClientEmail(e.target.value);
                  clearError("clientEmail");
                }}
                className={`w-full rounded-lg border bg-white px-3 py-1.5 text-xs font-medium text-slate-900 focus:border-[#0B1F3A] focus:outline-none ${
                  errors.clientEmail ? "border-[#E11D2E]" : "border-slate-300"
                }`}
              />
              {errors.clientEmail && (
                <p className="mt-0.5 text-[10px] font-semibold text-[#E11D2E]">
                  {errors.clientEmail}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Center: Pre-filled BHD Company Info */}
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-[#0B1F3A]/20 bg-gradient-to-br from-[#F8FBFF] to-[#EDF5FF] p-4 text-center lg:col-span-4">
          <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-[#0B1F3A] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            <ShieldCheck className="h-3 w-3 text-[#FF6670]" />
            Service Company
          </span>
          <p className="text-base font-black tracking-tight text-[#0B1F3A]">
            {BHD_COMPANY_INFO.name}
          </p>
          <p className="mt-1 text-xs font-semibold text-slate-700">
            {BHD_COMPANY_INFO.address}
          </p>
          <p className="text-xs font-semibold text-slate-700">
            {BHD_COMPANY_INFO.cityStateZip}
          </p>
          <p className="mt-2 text-xs font-extrabold text-[#E11D2E]">
            24 Hour Emergency Service: {BHD_COMPANY_INFO.emergencyPhone}
          </p>
          <p className="text-[11px] font-medium text-slate-500">
            {BHD_COMPANY_INFO.email}
          </p>
        </div>

        {/* Right: Tech Info */}
        <div className="space-y-2.5 rounded-xl border border-slate-300 bg-slate-50/70 p-3.5 lg:col-span-4">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B1F3A]">
            Technician &amp; Registration
          </p>
          <div className="grid grid-cols-1 gap-2">
            <div>
              <label className="mb-0.5 block text-[10px] font-bold text-slate-600">
                Tech Name <span className="text-[#E11D2E]">*</span>
              </label>
              <input
                type="text"
                placeholder="Tech Name"
                value={techName}
                onChange={(e) => {
                  setTechName(e.target.value);
                  clearError("techName");
                }}
                className={`w-full rounded-lg border bg-white px-3 py-1.5 text-xs font-medium text-slate-900 focus:border-[#0B1F3A] focus:outline-none ${
                  errors.techName ? "border-[#E11D2E]" : "border-slate-300"
                }`}
              />
              {errors.techName && (
                <p className="mt-0.5 text-[10px] font-semibold text-[#E11D2E]">
                  {errors.techName}
                </p>
              )}
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <div>
                <label className="mb-0.5 block text-[10px] font-bold text-slate-500">
                  Date <span className="text-[#E11D2E]">*</span>
                </label>
                <input
                  type="date"
                  value={reportDate}
                  onChange={(e) => {
                    setReportDate(e.target.value);
                    clearError("reportDate");
                  }}
                  className={`w-full rounded-lg border bg-white px-2 py-1 text-xs font-medium text-slate-900 focus:border-[#0B1F3A] focus:outline-none ${
                    errors.reportDate ? "border-[#E11D2E]" : "border-slate-300"
                  }`}
                />
              </div>
              <div>
                <label className="mb-0.5 block text-[10px] font-bold text-slate-500">
                  BFD Reg. #
                </label>
                <input
                  type="text"
                  placeholder="Reg #"
                  value={bfdRegNumber}
                  onChange={(e) => setBfdRegNumber(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-900 focus:border-[#0B1F3A] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-0.5 block text-[10px] font-bold text-slate-500">
                  Exp Date
                </label>
                <input
                  type="date"
                  value={bfdExpDate}
                  onChange={(e) => setBfdExpDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-900 focus:border-[#0B1F3A] focus:outline-none"
                />
              </div>
            </div>
            <SignaturePad
              label="Tech Signature"
              value={techSignature}
              onChange={(val) => {
                setTechSignature(val);
                clearError("techSignature");
              }}
              height={68}
              required
              error={errors.techSignature}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderSectionARow = (item: SectionAItem) => {
    const selected = responses[item.id] || "";
    const rowError = errors[`item_${item.id}`];
    return (
      <div
        key={item.id}
        className={`grid grid-cols-1 gap-3 border-b border-slate-200 p-3.5 transition-colors md:grid-cols-12 md:items-center md:gap-4 md:px-4 md:py-2.5 ${
          rowError
            ? "bg-red-50/80 ring-1 ring-inset ring-[#E11D2E]/40"
            : selected === "No"
              ? "bg-red-50/70"
              : "hover:bg-slate-50/70"
        }`}
      >
        <div className="text-xs font-semibold leading-snug text-slate-800 md:col-span-5 sm:text-sm">
          {item.label}
          <span className="ml-0.5 text-[#E11D2E]" aria-hidden="true">
            *
          </span>
          {rowError && (
            <span className="ml-2 text-[10px] font-bold text-[#E11D2E]">
              ({rowError})
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2 md:col-span-3">
          {item.options.map((opt) => {
            const isActive = selected === opt;
            const activeColor =
              opt === "Yes"
                ? "border-emerald-600 bg-emerald-600 text-white"
                : opt === "No"
                  ? "border-[#E11D2E] bg-[#E11D2E] text-white"
                  : "border-slate-600 bg-slate-600 text-white";
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setItemResponse(item.id, opt);
                  clearError(`item_${item.id}`);
                }}
                className={`rounded-lg border px-3 py-1 text-xs font-bold transition-all ${
                  isActive
                    ? activeColor
                    : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
        <div className="md:col-span-4">
          <input
            type="text"
            placeholder="Comments..."
            value={comments[item.id] || ""}
            onChange={(e) => setItemComment(item.id, e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:border-[#0B1F3A] focus:outline-none"
          />
        </div>
      </div>
    );
  };

  const printProps = {
    businessName,
    businessAddress,
    businessCityState,
    businessPhone,
    techName,
    techSignature,
    reportDate,
    bfdRegNumber,
    bfdExpDate,
    responses,
    comments,
    greaseHorizontal,
    greaseVertical,
    greaseHood,
    greaseFan,
    lastServiceDate,
    lastServiceCompany,
    lastServiceNotAvailable,
    cookingTypes,
    cookingOtherText,
    ownerRepName,
    ownerRepDate,
    ownerRepSignature,
    additionalComments,
    deficiencies,
    photos,
  };

  if (referenceId) {
    return (
      <>
        <InspectionReportPrintView {...printProps} />
        <div className="mx-auto max-w-3xl rounded-3xl border border-emerald-200 bg-white p-6 text-center shadow-xl sm:p-10 print:hidden">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h2 className="mt-5 text-2xl font-black text-[#0B1F3A] sm:text-3xl">
          Inspection Report Submitted!
        </h2>
        <p className="mt-2 text-sm font-semibold text-slate-600 sm:text-base">
          Reference ID:{" "}
          <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono font-bold text-[#0B1F3A]">
            {referenceId}
          </span>
        </p>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left text-xs text-slate-700 sm:text-sm space-y-1.5">
          <p className="flex items-center gap-2 font-semibold">
            <Mail className="h-4 w-4 text-emerald-600 shrink-0" />
            Report copy sent to client:{" "}
            <span className="font-bold text-[#0B1F3A]">{clientEmail}</span>
          </p>
          <p className="flex items-center gap-2 font-semibold">
            <ShieldCheck className="h-4 w-4 text-[#E11D2E] shrink-0" />
            Backup copy sent to:{" "}
            <span className="font-bold text-[#0B1F3A]">
              {BHD_COMPANY_INFO.email}
            </span>
          </p>
          {noItems.length > 0 && (
            <p className="flex items-center gap-2 pt-1 font-bold text-[#E11D2E]">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              Reminder: {noItems.length} deficiency item(s) marked NO — email a
              completed copy to exhaust.bfd-hood@boston.gov within 5 business days.
            </p>
          )}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            type="button"
            variant="primary"
            size="lg"
            leftIcon={<Printer className="h-4 w-4" />}
            onClick={handlePrint}
          >
            PRINT / SAVE PDF
          </Button>
          <Button
            type="button"
            variant="navy"
            size="lg"
            onClick={() => setReferenceId(null)}
          >
            EDIT / NEW REPORT
          </Button>
        </div>
      </div>
      </>
    );
  }

  return (
    <>
      <InspectionReportPrintView {...printProps} />
      <form onSubmit={handleSubmitReport} className="space-y-6 print:hidden">
      {/* Step Navigation Bar (hidden on print) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4 print:hidden">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid grid-cols-3 gap-2 sm:gap-3 flex-1">
            {[
              {
                page: 1 as const,
                title: "Page 1",
                subtitle: "Inspection Checklist",
                icon: ClipboardCheck,
              },
              {
                page: 2 as const,
                title: "Page 2",
                subtitle:
                  noItems.length > 0
                    ? `Deficiencies (${noItems.length})`
                    : "Deficiency Report",
                icon: FileText,
              },
              {
                page: 3 as const,
                title: "Page 3",
                subtitle: `Photos (${uploadedPhotoCount}/${photos.length})`,
                icon: Camera,
              },
            ].map((step) => {
              const Icon = step.icon;
              const isActive = activePage === step.page;
              return (
                <button
                  key={step.page}
                  type="button"
                  onClick={() => goToPage(step.page)}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all ${
                    isActive
                      ? "border-[#0B1F3A] bg-[#0B1F3A] text-white shadow-md"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      isActive
                        ? "bg-[#E11D2E] text-white"
                        : "bg-white text-[#0B1F3A] border border-slate-200"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-black leading-none">
                      {step.title}
                    </p>
                    <p
                      className={`mt-1 truncate text-[11px] font-medium ${
                        isActive ? "text-slate-200" : "text-slate-500"
                      }`}
                    >
                      {step.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-extrabold text-[#0B1F3A] transition-colors hover:border-[#0B1F3A] hover:bg-slate-50"
          >
            <Printer className="h-4 w-4 text-[#E11D2E]" />
            Print / Save 3-Page PDF
          </button>
        </div>
      </div>

      {submitError && (
        <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800 print:hidden">
          {submitError}
        </div>
      )}

      {/* =========================================================
          PAGE 1 — SECTION A & SIGNATURES
      ========================================================= */}
      <section
        className={`${
          activePage === 1 ? "block" : "hidden print:block"
        } space-y-5`}
      >
        {renderHeaderBox()}

        {noItems.length > 0 && (
          <div className="flex flex-col gap-2 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs font-semibold text-amber-950 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D2E]" />
              <span>
                <strong>{noItems.length} item(s) marked NO:</strong> Any NO answer
                requires the Deficiency Report on Page 2 to be completed and
                submitted to Boston Fire Department within 5 business days.
              </span>
            </div>
            <button
              type="button"
              onClick={() => goToPage(2)}
              className="shrink-0 rounded-lg bg-[#0B1F3A] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#132c52] print:hidden"
            >
              Go to Page 2 →
            </button>
          </div>
        )}

        {/* Section A Table */}
        <div className="overflow-hidden rounded-2xl border-2 border-[#0B1F3A] bg-white shadow-sm">
          {/* Desktop Table Header */}
          <div className="hidden bg-[#0B1F3A] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-white md:grid md:grid-cols-12 md:gap-4">
            <div className="md:col-span-5">Section A</div>
            <div className="md:col-span-3">Responses</div>
            <div className="md:col-span-4">Comments</div>
          </div>

          {SECTION_A_TOP_ITEMS.map(renderSectionARow)}

          {/* Item 3: Grease load < 2000 microns */}
          <div
            className={`grid grid-cols-1 gap-3 border-b border-slate-200 p-3.5 md:grid-cols-12 md:items-center md:gap-4 md:px-4 md:py-3 ${
              errors.item_3a || errors.item_3b || errors.item_3c
                ? "bg-red-50/80 ring-1 ring-inset ring-[#E11D2E]/40"
                : ""
            }`}
          >
            <div className="text-xs font-semibold text-slate-800 md:col-span-5 sm:text-sm">
              3. Is the grease load &lt; 2000 microns:{" "}
              <span className="text-[#E11D2E]">*</span>
              <div className="mt-1.5 space-y-1 pl-3 text-xs text-slate-600">
                <p>a) horizontal</p>
                <p>b) vertical</p>
                <p>c) hood</p>
              </div>
            </div>
            <div className="space-y-1.5 md:col-span-3">
              {[
                {
                  key: "a",
                  label: "a) horizontal",
                  val: greaseHorizontal,
                  set: setGreaseHorizontal,
                },
                {
                  key: "b",
                  label: "b) vertical",
                  val: greaseVertical,
                  set: setGreaseVertical,
                },
                {
                  key: "c",
                  label: "c) hood",
                  val: greaseHood,
                  set: setGreaseHood,
                },
              ].map((sub) => (
                <div key={sub.key} className="flex items-center gap-2">
                  <span className="w-20 text-[11px] font-bold text-slate-500 md:hidden">
                    {sub.label}
                  </span>
                  {(["Yes", "No"] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => sub.set(sub.val === opt ? "" : opt)}
                      className={`rounded-md border px-2.5 py-0.5 text-xs font-bold transition-all ${
                        sub.val === opt
                          ? opt === "Yes"
                            ? "border-emerald-600 bg-emerald-600 text-white"
                            : "border-[#E11D2E] bg-[#E11D2E] text-white"
                          : "border-slate-300 bg-white text-slate-700"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ))}
            </div>
            <div className="md:col-span-4">
              <input
                type="text"
                placeholder="Comments for Item 3..."
                value={comments["3"] || ""}
                onChange={(e) => setItemComment("3", e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:border-[#0B1F3A] focus:outline-none"
              />
            </div>
          </div>

          {/* Item 4: Fan grease load < 3175 microns */}
          <div
            className={`grid grid-cols-1 gap-3 border-b border-slate-200 p-3.5 md:grid-cols-12 md:items-center md:gap-4 md:px-4 md:py-2.5 ${
              greaseFan === "No" ? "bg-red-50/70" : ""
            }`}
          >
            <div className="text-xs font-semibold text-slate-800 md:col-span-5 sm:text-sm">
              4. Is the grease load in the fan &lt; 3175 microns?{" "}
              <span className="text-[#E11D2E]">*</span>
              {errors.item_4 && (
                <span className="ml-2 text-[10px] font-bold text-[#E11D2E]">
                  ({errors.item_4})
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 md:col-span-3">
              {(["Yes", "No"] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setGreaseFan(greaseFan === opt ? "" : opt)}
                  className={`rounded-lg border px-3 py-1 text-xs font-bold transition-all ${
                    greaseFan === opt
                      ? opt === "Yes"
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-[#E11D2E] bg-[#E11D2E] text-white"
                      : "border-slate-300 bg-white text-slate-700"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            <div className="md:col-span-4">
              <input
                type="text"
                placeholder="Comments..."
                value={comments["4"] || ""}
                onChange={(e) => setItemComment("4", e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:border-[#0B1F3A] focus:outline-none"
              />
            </div>
          </div>

          {/* Item 5: Last service cleaning date */}
          <div
            className={`grid grid-cols-1 gap-3 border-b border-slate-200 p-3.5 md:grid-cols-12 md:items-center md:gap-4 md:px-4 md:py-3 ${
              errors.item_5 ? "bg-red-50/80 ring-1 ring-inset ring-[#E11D2E]/40" : ""
            }`}
          >
            <div className="text-xs font-semibold text-slate-800 md:col-span-5 sm:text-sm">
              5. Last service cleaning date?{" "}
              <span className="text-[#E11D2E]">*</span>
              {errors.item_5 && (
                <span className="ml-2 text-[10px] font-bold text-[#E11D2E]">
                  ({errors.item_5})
                </span>
              )}
            </div>
            <div className="md:col-span-3">
              <input
                type="date"
                disabled={lastServiceNotAvailable}
                value={lastServiceDate}
                onChange={(e) => setLastServiceDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 disabled:bg-slate-100 disabled:text-slate-400"
              />
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center md:col-span-4">
              <input
                type="text"
                placeholder="Co. Name..."
                disabled={lastServiceNotAvailable}
                value={lastServiceCompany}
                onChange={(e) => setLastServiceCompany(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 disabled:bg-slate-100"
              />
              <label className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={lastServiceNotAvailable}
                  onChange={(e) => setLastServiceNotAvailable(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#0B1F3A]"
                />
                Not Available
              </label>
            </div>
          </div>

          {/* Items 6a through 21 */}
          {SECTION_A_MAIN_ITEMS.map(renderSectionARow)}

          {/* Item 22: Type of cooking system */}
          <div
            className={`grid grid-cols-1 gap-3 border-b border-slate-200 p-3.5 md:grid-cols-12 md:items-center md:gap-4 md:px-4 md:py-3 ${
              errors.item_22 || errors.item_22_other
                ? "bg-red-50/80 ring-1 ring-inset ring-[#E11D2E]/40"
                : ""
            }`}
          >
            <div className="text-xs font-semibold text-slate-800 md:col-span-5 sm:text-sm">
              22. Type of cooking system (check all that apply){" "}
              <span className="text-[#E11D2E]">*</span>
              {(errors.item_22 || errors.item_22_other) && (
                <span className="ml-2 text-[10px] font-bold text-[#E11D2E]">
                  ({errors.item_22 || errors.item_22_other})
                </span>
              )}
            </div>
            <div className="md:col-span-7 space-y-2">
              <div className="flex flex-wrap gap-2">
                {COOKING_TYPES.map((type) => {
                  const checked = cookingTypes.includes(type);
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => toggleCookingType(type)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-all ${
                        checked
                          ? "border-[#0B1F3A] bg-[#0B1F3A] text-white"
                          : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
                      }`}
                    >
                      {checked ? "✓ " : ""}
                      {type === "Other" ? "Other (please specify)" : type}
                    </button>
                  );
                })}
              </div>
              {cookingTypes.includes("Other") && (
                <input
                  type="text"
                  placeholder="Specify other cooking system..."
                  value={cookingOtherText}
                  onChange={(e) => setCookingOtherText(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-800 focus:border-[#0B1F3A] focus:outline-none"
                />
              )}
            </div>
          </div>

          {/* Owner Rep Footer */}
          <div className="grid grid-cols-1 gap-4 bg-slate-50 p-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-4">
              <label className="mb-1 block text-xs font-bold text-[#0B1F3A]">
                Owner Rep Name <span className="text-[#E11D2E]">*</span>
              </label>
              <input
                type="text"
                placeholder="Owner / Manager Name"
                value={ownerRepName}
                onChange={(e) => {
                  setOwnerRepName(e.target.value);
                  clearError("ownerRepName");
                }}
                className={`w-full rounded-lg border bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-[#0B1F3A] focus:outline-none ${
                  errors.ownerRepName ? "border-[#E11D2E]" : "border-slate-300"
                }`}
              />
              {errors.ownerRepName && (
                <p className="mt-0.5 text-[10px] font-semibold text-[#E11D2E]">
                  {errors.ownerRepName}
                </p>
              )}
            </div>
            <div className="md:col-span-3">
              <label className="mb-1 block text-xs font-bold text-[#0B1F3A]">
                Date <span className="text-[#E11D2E]">*</span>
              </label>
              <input
                type="date"
                value={ownerRepDate}
                onChange={(e) => {
                  setOwnerRepDate(e.target.value);
                  clearError("ownerRepDate");
                }}
                className={`w-full rounded-lg border bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-[#0B1F3A] focus:outline-none ${
                  errors.ownerRepDate ? "border-[#E11D2E]" : "border-slate-300"
                }`}
              />
            </div>
            <div className="md:col-span-5">
              <SignaturePad
                label="Owner Rep Signature"
                value={ownerRepSignature}
                onChange={(val) => {
                  setOwnerRepSignature(val);
                  clearError("ownerRepSignature");
                }}
                height={76}
                required
                error={errors.ownerRepSignature}
              />
            </div>
          </div>
        </div>

        {/* Official BFD Legal Notice */}
        <div className="rounded-xl border border-slate-300 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
          <p className="font-bold text-[#0B1F3A]">
            Any <u>NO</u> answer requires the deficiency report on page 2 to be
            completed and submitted as instructed on the bottom of page 2.
            N/A – Not applicable
          </p>
          <p className="mt-1.5">
            A record of this service is to be maintained on premise and made
            available for inspection by a member of the Boston Fire Department,
            and Health or Building Inspectors from the City of Boston&apos;s
            Inspectional Services Department. It is the owner/tenant&apos;s
            responsibility to maintain your equipment in good working order. It
            is the responsibility of the cleaning company technician to report all
            deficiencies to the proper authority having jurisdiction.
          </p>
        </div>

        <div className="flex justify-end print:hidden">
          <Button
            type="button"
            variant="primary"
            size="lg"
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => goToPage(2)}
          >
            NEXT: PAGE 2 — DEFICIENCY REPORT
          </Button>
        </div>
      </section>

      {/* =========================================================
          PAGE 2 — DEFICIENCY REPORT
      ========================================================= */}
      <section
        className={`${
          activePage === 2 ? "block" : "hidden print:block print:break-before-page"
        } space-y-5`}
      >
        {renderHeaderBox()}

        <div className="rounded-2xl border-2 border-[#0B1F3A] bg-white p-4 shadow-sm sm:p-6 space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-black text-[#0B1F3A]">
                Page 2 — Additional Comments &amp; Deficiency Report
              </h3>
              <p className="text-xs text-slate-500">
                List any Section A items answered &ldquo;NO&rdquo; or observed
                fire safety deficiencies.
              </p>
            </div>
            {noItems.length > 0 && (
              <button
                type="button"
                onClick={syncNoItemsToDeficiencies}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#E11D2E] px-3 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#c81827] print:hidden"
              >
                <Plus className="h-3.5 w-3.5" />
                Auto-Fill {noItems.length} &ldquo;NO&rdquo; Item(s)
              </button>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0B1F3A]">
              Additional Comments:
            </label>
            <textarea
              rows={3}
              placeholder="Enter any general inspection notes or additional comments..."
              value={additionalComments}
              onChange={(e) => setAdditionalComments(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0B1F3A] focus:outline-none"
            />
          </div>

          {/* Deficiency Table */}
          <div className="overflow-hidden rounded-xl border border-slate-300">
            <div className="hidden bg-[#0B1F3A] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white sm:grid sm:grid-cols-12 sm:gap-4">
              <div className="sm:col-span-3">Section / Item #</div>
              <div className="sm:col-span-8">Description of Deficiencies</div>
              <div className="sm:col-span-1 text-right print:hidden">Action</div>
            </div>

            <div className="divide-y divide-slate-200">
              {deficiencies.map((row, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-12 sm:items-center sm:gap-4"
                >
                  <div className="sm:col-span-3">
                    <input
                      type="text"
                      placeholder="e.g. 6b, 11"
                      value={row.sectionItem}
                      onChange={(e) =>
                        updateDeficiencyRow(index, "sectionItem", e.target.value)
                      }
                      className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-900 focus:border-[#0B1F3A] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-8">
                    <input
                      type="text"
                      placeholder="Description of deficiency..."
                      value={row.description}
                      onChange={(e) =>
                        updateDeficiencyRow(index, "description", e.target.value)
                      }
                      className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-900 focus:border-[#0B1F3A] focus:outline-none"
                    />
                  </div>
                  <div className="flex justify-end sm:col-span-1 print:hidden">
                    <button
                      type="button"
                      onClick={() => removeDeficiencyRow(index)}
                      aria-label="Remove row"
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-[#E11D2E]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={addDeficiencyRow}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0B1F3A] hover:bg-slate-100 print:hidden"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Deficiency Row
          </button>

          <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-xs text-slate-700">
            <p className="font-extrabold italic text-[#0B1F3A]">Please Note</p>
            <p className="mt-1">
              If deficiencies are found please scan and email a completed copy of
              this report to the Boston Fire Department within 5 business days
              to{" "}
              <a
                href="mailto:exhaust.bfd-hood@boston.gov"
                className="font-bold text-blue-700 underline"
              >
                exhaust.bfd-hood@boston.gov
              </a>
              .
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Button
            type="button"
            variant="navy"
            size="lg"
            leftIcon={<ArrowLeft className="h-4 w-4" />}
            onClick={() => goToPage(1)}
          >
            BACK: PAGE 1
          </Button>
          <Button
            type="button"
            variant="primary"
            size="lg"
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => goToPage(3)}
          >
            NEXT: PAGE 3 — BEFORE &amp; AFTER PHOTOS
          </Button>
        </div>
      </section>

      {/* =========================================================
          PAGE 3 — BEFORE & AFTER PICTURES (6–8 PHOTOS)
      ========================================================= */}
      <section
        className={`${
          activePage === 3 ? "block" : "hidden print:block print:break-before-page"
        } space-y-5`}
      >
        <div className="rounded-2xl border-2 border-[#0B1F3A] bg-white p-4 shadow-sm sm:p-6 space-y-5">
          <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#E11D2E]">
                Page 3 of 3 — Photographic Documentation
              </p>
              <h3 className="text-xl font-black text-[#0B1F3A]">
                Before &amp; After Service Pictures (6–8 Photos){" "}
                <span className="text-[#E11D2E]">*</span>
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Upload <strong>minimum 6</strong> (up to 8) Before &amp; After
                photos ({uploadedPhotoCount}/6 minimum uploaded). Images are
                automatically compressed for fast email delivery.
              </p>
            </div>
            {photos.length < 8 && (
              <button
                type="button"
                onClick={addPhotoPair}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#0B1F3A] bg-[#0B1F3A] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#132c52] print:hidden"
              >
                <Plus className="h-4 w-4" />
                Add 4th Pair (Up to 8 Photos)
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {photos.map((slot, idx) => (
              <div
                key={slot.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-300 bg-slate-50/70 p-3.5"
              >
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold uppercase ${
                        slot.type === "Before"
                          ? "bg-amber-100 text-amber-900"
                          : "bg-emerald-100 text-emerald-900"
                      }`}
                    >
                      {slot.type}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      Photo #{idx + 1}
                    </span>
                  </div>
                  {slot.dataUrl && (
                    <button
                      type="button"
                      onClick={() => clearPhotoSlot(slot.id)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#E11D2E] hover:underline print:hidden"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  )}
                </div>

                <input
                  type="text"
                  value={slot.area}
                  onChange={(e) => updatePhotoMeta(slot.id, "area", e.target.value)}
                  placeholder="Area label (e.g. Hood & Baffle Filters)"
                  className="mb-2.5 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 focus:border-[#0B1F3A] focus:outline-none"
                />

                {slot.dataUrl ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={slot.dataUrl}
                      alt={`${slot.type} - ${slot.area}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <label className="flex aspect-[16/10] w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white p-4 text-center transition-colors hover:border-[#E11D2E] hover:bg-red-50/20 print:hidden">
                    <ImagePlus className="h-7 w-7 text-slate-400" />
                    <span className="mt-2 text-xs font-bold text-[#0B1F3A]">
                      Tap to Upload {slot.type} Photo
                    </span>
                    <span className="mt-0.5 text-[11px] text-slate-500">
                      JPG, PNG or WEBP
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handlePhotoUpload(slot.id, e)}
                    />
                  </label>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Final Submit & Actions Bar */}
        <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-[#F8FBFF] to-[#EDF5FF] p-5 shadow-sm print:hidden">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1">
              <p className="text-sm font-black text-[#0B1F3A]">
                Ready to Submit &amp; Send Copies?
              </p>
              <p className="text-xs text-slate-600">
                Clicking submit will email this complete 3-page report &amp;
                Before/After photos to{" "}
                <strong>{clientEmail || "the client"}</strong> and{" "}
                <strong>{BHD_COMPANY_INFO.email}</strong> (backup).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                variant="navy"
                size="lg"
                leftIcon={<ArrowLeft className="h-4 w-4" />}
                onClick={() => goToPage(2)}
              >
                BACK: PAGE 2
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                leftIcon={<Printer className="h-4 w-4" />}
                onClick={handlePrint}
              >
                PRINT / PDF
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={isSubmitting}
                rightIcon={<Send className="h-4 w-4" />}
              >
                SUBMIT &amp; EMAIL REPORT
              </Button>
            </div>
          </div>
        </div>
      </section>
      </form>
    </>
  );
}
