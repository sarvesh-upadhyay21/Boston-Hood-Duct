"use client";

import React from "react";
import {
  BHD_COMPANY_INFO,
  ResponseOption,
  SECTION_A_MAIN_ITEMS,
  SECTION_A_TOP_ITEMS,
} from "@/data/inspectionReportSchema";

export interface InspectionPrintProps {
  businessName: string;
  businessAddress: string;
  businessCityState: string;
  businessPhone: string;
  techName: string;
  techSignature: string;
  reportDate: string;
  bfdRegNumber: string;
  bfdExpDate: string;
  responses: Record<string, ResponseOption>;
  comments: Record<string, string>;
  greaseHorizontal: ResponseOption;
  greaseVertical: ResponseOption;
  greaseHood: ResponseOption;
  greaseFan: ResponseOption;
  lastServiceDate: string;
  lastServiceCompany: string;
  lastServiceNotAvailable: boolean;
  cookingTypes: string[];
  cookingOtherText: string;
  ownerRepName: string;
  ownerRepDate: string;
  ownerRepSignature: string;
  additionalComments: string;
  deficiencies: { sectionItem: string; description: string }[];
  photos: {
    id: string;
    type: "Before" | "After";
    area: string;
    dataUrl: string;
  }[];
}

function PrintCheckbox({
  checked,
  label,
}: {
  checked: boolean;
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-1 mr-2.5">
      <span className="inline-flex h-3 w-3 items-center justify-center border border-black text-[9px] font-bold leading-none">
        {checked ? "✓" : ""}
      </span>
      <span>{label}</span>
    </span>
  );
}

function PrintHeaderBoxes(props: {
  businessName: string;
  businessAddress: string;
  businessCityState: string;
  businessPhone: string;
  techName: string;
  techSignature: string;
  reportDate: string;
  bfdRegNumber: string;
  bfdExpDate: string;
}) {
  return (
    <div className="grid grid-cols-12 gap-2 text-[10px] leading-tight text-black">
      {/* Left Box: Business Info */}
      <div className="col-span-4 border border-black p-1.5 space-y-1">
        <div className="flex border-b border-black/60 pb-0.5">
          <span className="font-semibold shrink-0 mr-1">Business Name:</span>
          <span className="truncate">{props.businessName}</span>
        </div>
        <div className="flex border-b border-black/60 pb-0.5">
          <span className="font-semibold shrink-0 mr-1">Address:</span>
          <span className="truncate">{props.businessAddress}</span>
        </div>
        <div className="flex border-b border-black/60 pb-0.5">
          <span className="font-semibold shrink-0 mr-1">City &amp; State:</span>
          <span className="truncate">{props.businessCityState}</span>
        </div>
        <div className="flex">
          <span className="font-semibold shrink-0 mr-1">Business Phone:</span>
          <span className="truncate">{props.businessPhone}</span>
        </div>
      </div>

      {/* Center: BHD Company Info */}
      <div className="col-span-4 flex flex-col items-center justify-center text-center px-1">
        <p className="text-[11px] font-bold">{BHD_COMPANY_INFO.name}</p>
        <p className="text-[10px] font-semibold">{BHD_COMPANY_INFO.address}</p>
        <p className="text-[10px] font-semibold">
          {BHD_COMPANY_INFO.cityStateZip}
        </p>
        <p className="text-[10px] font-bold mt-0.5">
          24 Hour Emergency Service: {BHD_COMPANY_INFO.emergencyPhone}
        </p>
      </div>

      {/* Right Box: Tech Info */}
      <div className="col-span-4 border border-black p-1.5 space-y-1">
        <div className="flex border-b border-black/60 pb-0.5">
          <span className="font-semibold shrink-0 mr-1">Tech Name:</span>
          <span className="truncate">{props.techName}</span>
        </div>
        <div className="flex items-center border-b border-black/60 pb-0.5 min-h-[18px]">
          <span className="font-semibold shrink-0 mr-1">Signature:</span>
          {props.techSignature ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={props.techSignature}
              alt="Tech Signature"
              className="h-4 max-w-[120px] object-contain"
            />
          ) : null}
        </div>
        <div className="flex border-b border-black/60 pb-0.5">
          <span className="font-semibold shrink-0 mr-1">Date:</span>
          <span>{props.reportDate}</span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="truncate">
            <strong className="font-semibold">BFD Reg. #:</strong>{" "}
            {props.bfdRegNumber}
          </span>
          <span className="truncate">
            <strong className="font-semibold">Exp Date:</strong>{" "}
            {props.bfdExpDate}
          </span>
        </div>
      </div>
    </div>
  );
}

export function InspectionReportPrintView(props: InspectionPrintProps) {
  const uploadedPhotos = props.photos.filter((p) => Boolean(p.dataUrl));
  const totalPages = uploadedPhotos.length > 0 ? 3 : 2;

  const filledDeficiencies = props.deficiencies.filter(
    (d) => d.sectionItem.trim() || d.description.trim()
  );
  const deficiencyTableRows = Array.from({
    length: Math.max(16, filledDeficiencies.length),
  }).map((_, i) => filledDeficiencies[i] ?? { sectionItem: "", description: "" });

  return (
    <div className="hidden print:block text-black bg-white font-serif">
      {/* =========================================================
          PRINT PAGE 1 — OFFICIAL BFD FORM
      ========================================================= */}
      <div className="space-y-2">
        <div className="flex items-start justify-between border-b border-transparent">
          <div className="w-16" />
          <div className="text-center flex-1">
            <p className="text-[13px] font-bold leading-tight">
              Boston Fire Department
            </p>
            <p className="text-[13px] font-bold leading-tight">
              Cleaning and Inspection of Commercial Hood and Ventilation System
              &amp; Deficiency Report
            </p>
          </div>
          <div className="w-16 text-right text-[9px]">August 2010</div>
        </div>

        <PrintHeaderBoxes {...props} />

        {/* Section A Table */}
        <table className="w-full border-collapse border border-black text-[9.5px] leading-tight">
          <thead>
            <tr className="font-bold">
              <th className="w-[46%] border border-black px-1.5 py-0.5 text-left">
                Section A
              </th>
              <th className="w-[24%] border border-black px-1.5 py-0.5 text-center">
                Responses
              </th>
              <th className="w-[30%] border border-black px-1.5 py-0.5 text-left">
                Comments
              </th>
            </tr>
          </thead>
          <tbody>
            {SECTION_A_TOP_ITEMS.map((item) => (
              <tr key={item.id}>
                <td className="border border-black px-1.5 py-0.5">
                  {item.label}
                </td>
                <td className="border border-black px-1.5 py-0.5">
                  {item.options.map((opt) => (
                    <PrintCheckbox
                      key={opt}
                      label={opt}
                      checked={props.responses[item.id] === opt}
                    />
                  ))}
                </td>
                <td className="border border-black px-1.5 py-0.5">
                  {props.comments[item.id] || ""}
                </td>
              </tr>
            ))}

            {/* Item 3 */}
            <tr>
              <td className="border border-black px-1.5 py-0.5">
                <div>3. Is the grease load &lt; 2000 microns:</div>
                <div className="pl-6">a) horizontal</div>
                <div className="pl-6">b) vertical</div>
                <div className="pl-6">c) hood</div>
              </td>
              <td className="border border-black px-1.5 py-0.5">
                <div>&nbsp;</div>
                <div>
                  <PrintCheckbox
                    label="Yes"
                    checked={props.greaseHorizontal === "Yes"}
                  />
                  <PrintCheckbox
                    label="No"
                    checked={props.greaseHorizontal === "No"}
                  />
                </div>
                <div>
                  <PrintCheckbox
                    label="Yes"
                    checked={props.greaseVertical === "Yes"}
                  />
                  <PrintCheckbox
                    label="No"
                    checked={props.greaseVertical === "No"}
                  />
                </div>
                <div>
                  <PrintCheckbox
                    label="Yes"
                    checked={props.greaseHood === "Yes"}
                  />
                  <PrintCheckbox
                    label="No"
                    checked={props.greaseHood === "No"}
                  />
                </div>
              </td>
              <td className="border border-black px-1.5 py-0.5 align-top">
                {props.comments["3"] || ""}
              </td>
            </tr>

            {/* Item 4 */}
            <tr>
              <td className="border border-black px-1.5 py-0.5">
                4. Is the grease load in the fan &lt; 3175 microns?
              </td>
              <td className="border border-black px-1.5 py-0.5">
                <PrintCheckbox label="Yes" checked={props.greaseFan === "Yes"} />
                <PrintCheckbox label="No" checked={props.greaseFan === "No"} />
              </td>
              <td className="border border-black px-1.5 py-0.5">
                {props.comments["4"] || ""}
              </td>
            </tr>

            {/* Item 5 */}
            <tr>
              <td className="border border-black px-1.5 py-0.5">
                5. Last service cleaning date?
              </td>
              <td className="border border-black px-1.5 py-0.5 text-center">
                {props.lastServiceNotAvailable
                  ? "Not Available"
                  : props.lastServiceDate || "/    /"}
              </td>
              <td className="border border-black px-1.5 py-0.5">
                <div className="flex items-center justify-between gap-1">
                  <span>Co. Name: {props.lastServiceCompany}</span>
                  <PrintCheckbox
                    label="Not Available"
                    checked={props.lastServiceNotAvailable}
                  />
                </div>
              </td>
            </tr>

            {/* Items 6a through 21 */}
            {SECTION_A_MAIN_ITEMS.map((item) => (
              <tr key={item.id}>
                <td className="border border-black px-1.5 py-0.5">
                  {item.label}
                </td>
                <td className="border border-black px-1.5 py-0.5">
                  {item.options.map((opt) => (
                    <PrintCheckbox
                      key={opt}
                      label={opt}
                      checked={props.responses[item.id] === opt}
                    />
                  ))}
                </td>
                <td className="border border-black px-1.5 py-0.5">
                  {props.comments[item.id] || ""}
                </td>
              </tr>
            ))}

            {/* Item 22 */}
            <tr>
              <td className="border border-black px-1.5 py-0.5 align-top">
                22. Type of cooking system (check all that apply)
              </td>
              <td colSpan={2} className="border border-black px-1.5 py-0.5">
                <div>
                  <PrintCheckbox
                    label="Solid Fuel"
                    checked={props.cookingTypes.includes("Solid Fuel")}
                  />
                  <PrintCheckbox
                    label="Wok"
                    checked={props.cookingTypes.includes("Wok")}
                  />
                </div>
                <div>
                  <PrintCheckbox
                    label="Charbroil"
                    checked={props.cookingTypes.includes("Charbroil")}
                  />
                </div>
                <div>
                  <PrintCheckbox
                    label={`Other (please specify): ${props.cookingOtherText}`}
                    checked={props.cookingTypes.includes("Other")}
                  />
                </div>
              </td>
            </tr>

            {/* Owner Rep Row */}
            <tr>
              <td className="border border-black px-1.5 py-1">
                Owner Rep Name: {props.ownerRepName}
              </td>
              <td className="border border-black px-1.5 py-1">
                Date: {props.ownerRepDate}
              </td>
              <td className="border border-black px-1.5 py-1">
                <div className="flex items-center gap-1">
                  <span>Owner Rep Signature:</span>
                  {props.ownerRepSignature ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={props.ownerRepSignature}
                      alt="Owner Rep Signature"
                      className="h-4 max-w-[110px] object-contain"
                    />
                  ) : null}
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <div className="text-[9px] leading-snug pt-0.5">
          <p className="font-bold">
            Any <u>NO</u> answer requires the deficiency report on page 2 to be
            completed and submitted as instructed on the bottom of page 2.
            <br />
            N/A – Not applicable
          </p>
          <p className="mt-1">
            A record of this service is to be maintained on premise and made
            available for inspection by a member of the Boston Fire Department,
            and Health or Building Inspectors from the City of Boston&apos;s
            Inspectional Services Department. It is the owner/tenant&apos;s
            responsibility to maintain your equipment in good working order. It
            is the responsibility of the cleaning company technician to report all
            deficiencies to the proper authority having jurisdiction.
          </p>
        </div>
      </div>

      {/* =========================================================
          PRINT PAGE 2 — OFFICIAL DEFICIENCY REPORT
      ========================================================= */}
      <div className="break-before-page space-y-3 pt-1">
        <div className="text-right text-[9px]">August 2010</div>

        <PrintHeaderBoxes {...props} />

        <div className="pt-2 text-[11px]">
          <p className="font-bold italic underline">Additional Comments:</p>
          {props.additionalComments && (
            <p className="mt-1 whitespace-pre-wrap text-[10px]">
              {props.additionalComments}
            </p>
          )}
        </div>

        <table className="w-full border-collapse border border-black text-[10px]">
          <thead>
            <tr>
              <th className="w-[22%] border border-black px-2 py-1 text-center font-bold">
                Section / Item #
              </th>
              <th className="w-[78%] border border-black px-2 py-1 text-center font-bold">
                Description of Deficiencies
              </th>
            </tr>
          </thead>
          <tbody>
            {deficiencyTableRows.map((row, idx) => (
              <tr key={idx}>
                <td className="h-6 border border-black px-2 py-0.5 text-center">
                  {row.sectionItem}
                </td>
                <td className="h-6 border border-black px-2 py-0.5">
                  {row.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="pt-2 text-[10px] leading-snug">
          <p className="font-bold italic">Please Note</p>
          <p>
            If deficiencies are found please scan and email a completed copy of
            this report to the Boston Fire Department within 5 business days to{" "}
            <span className="underline text-blue-800">
              exhaust.bfd-hood@boston.gov
            </span>
            .
          </p>
        </div>

        <div className="pt-6 text-center text-[10px] font-bold">
          Page 2 of {totalPages}
        </div>
      </div>

      {/* =========================================================
          PRINT PAGE 3 — BEFORE & AFTER PICTURES
      ========================================================= */}
      {uploadedPhotos.length > 0 && (
        <div className="break-before-page space-y-3 pt-1">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold">
              Before &amp; After Photographic Documentation
            </span>
            <span className="text-[9px]">Page 3 of 3</span>
          </div>

          <PrintHeaderBoxes {...props} />

          <div className="grid grid-cols-2 gap-3 pt-2">
            {uploadedPhotos.map((photo, idx) => (
              <div
                key={photo.id}
                className="border border-black p-1.5 break-inside-avoid"
              >
                <p className="mb-1 text-[9.5px] font-bold">
                  #{idx + 1} [{photo.type.toUpperCase()}] — {photo.area}
                </p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.dataUrl}
                  alt={`${photo.type} - ${photo.area}`}
                  className="h-44 w-full object-cover border border-black/40"
                />
              </div>
            ))}
          </div>

          <div className="pt-2 text-center text-[10px] font-bold">
            Page 3 of 3
          </div>
        </div>
      )}
    </div>
  );
}
