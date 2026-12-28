import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowDown,
  BookOpen,
  CheckCircle2,
  FileCheck2,
  Flame,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { blogPosts } from "@/data/blog";
import { serviceImages } from "@/data/serviceImages";
import { BlogListing } from "@/components/blog/BlogListing";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: {
    absolute: "Commercial Kitchen Fire Safety & Hood Cleaning Blog | Boston",
  },
  description:
    "Explore expert guides on NFPA 96, kitchen hood cleaning, fire safety codes and exhaust maintenance. Get practical tips for Boston restaurants and businesses.",
  alternates: {
    canonical: "https://bostonhoodandduct.com/blog/",
  },
};

const heroTopics = [
  "NFPA 96 Compliance",
  "MA 527 CMR 1.00",
  "Boston Fire Prevention",
];

export default function BlogPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-blue-200/50 bg-gradient-to-br from-[#F8FBFF] via-[#EDF5FF] to-[#DCEBFF] pt-28 pb-14 shadow-[0_18px_48px_-32px_rgba(11,31,58,0.28)] sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
        {/* Soft Grid Pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(11,31,58,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(11,31,58,0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Top Left Blue Glow */}
        <div
          className="pointer-events-none absolute -left-40 -top-40 h-[550px] w-[550px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(147,197,253,0.08) 40%, transparent 70%)",
          }}
        />

        {/* Bottom Right Blue Glow */}
        <div
          className="pointer-events-none absolute -bottom-40 -right-32 h-[500px] w-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(37,99,235,0.14) 0%, rgba(255,255,255,0) 70%)",
          }}
        />

        {/* Top Decorative Gradient Accent */}
        <div className="pointer-events-none absolute right-0 top-0 h-1 w-full bg-gradient-to-r from-white via-[#FF6975]/70 to-[#E11D2E]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Content */}
            <div className="space-y-5 sm:space-y-6 lg:col-span-7">
              {/* Authority Badge Pill */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/20 bg-white/90 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0B1F3A] shadow-xs">
                <Flame className="h-3.5 w-3.5 flex-shrink-0 text-[#E11D2E]" />
                <span>Fire Safety &amp; Compliance Knowledge Base</span>
              </div>

              {/* Main H1 */}
              <h1 className="text-[clamp(1.85rem,3.3vw,2.75rem)] font-black leading-[1.1] tracking-tight text-[#0B1F3A]">
                Commercial Hood &amp; Exhaust{" "}
                <span className="text-[#E11D2E]">Safety Insights</span>
              </h1>

              {/* Topic Standards Bar */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-extrabold uppercase tracking-wide text-[#0B1F3A] sm:text-sm">
                {heroTopics.map((topic, index) => (
                  <div key={topic} className="inline-flex items-center gap-3">
                    {index > 0 && (
                      <span
                        className="h-4 w-0.5 bg-[#E11D2E]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{topic}</span>
                  </div>
                ))}
              </div>

              {/* Description */}
              <p className="max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                Stay ahead of city inspections and insurance requirements with
                practical, field-tested guides written for Massachusetts
                restaurant owners, facility managers, and commercial kitchens.
              </p>

              {/* Value Highlight Pills */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs font-extrabold text-[#0B1F3A] sm:text-sm">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/95 px-3 py-1.5 shadow-xs">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Inspection-Ready Guides
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/95 px-3 py-1.5 shadow-xs">
                  <FileCheck2 className="h-4 w-4 text-blue-600" />
                  Code &amp; Record Checklists
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/95 px-3 py-1.5 shadow-xs">
                  <CheckCircle2 className="h-4 w-4 text-[#E11D2E]" />
                  {blogPosts.length} Expert Articles
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2 sm:gap-4">
                <Button
                  href="#blog-resources"
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowDown className="h-4 w-4" />}
                >
                  EXPLORE SAFETY GUIDES
                </Button>
                <Button
                  href="/contact#contact-form"
                  variant="navy"
                  size="lg"
                  leftIcon={<PhoneCall className="h-4 w-4" />}
                >
                  REQUEST FREE QUOTE
                </Button>
              </div>
            </div>

            {/* Right Image Showcase */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white bg-[#0B1F3A] shadow-[0_26px_65px_rgba(11,31,58,0.18),0_10px_30px_rgba(185,28,43,0.14)] ring-1 ring-[#E11D2E]/15 sm:aspect-[16/10] lg:aspect-[4/3]">
                <Image
                  src={serviceImages.blogHero}
                  alt="Certified Boston Hood & Duct Fire Safety Specialist reviewing NFPA 96 compliance checklist"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071629]/75 via-transparent to-transparent" />

                {/* Floating Resource Card */}
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/60 bg-white/95 p-3.5 shadow-xl backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-5 sm:p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#E11D2E] text-white shadow-md">
                      <BookOpen className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#E11D2E] sm:text-xs">
                        NFPA 96 · 527 CMR 1.00 · BFD §16-53
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-slate-700">
                        Written by Certified Hood &amp; Exhaust Specialists
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative z-10 mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blog" },
            ]}
          />
        </div>
      </section>

      <BlogListing posts={blogPosts} />
    </>
  );
}

/* Legacy paginated implementation removed: pagination is now handled client-side. */
