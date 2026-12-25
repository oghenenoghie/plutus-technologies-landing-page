import type { Metadata } from "next";
import { Contact } from "@/components/sections/contact";
import { Editions } from "@/components/sections/editions";
import { Engineering } from "@/components/sections/engineering";
import { Hero } from "@/components/sections/hero";
import { AccountingArea, AnalyticsArea, HrArea, InventoryArea, PayrollArea } from "@/components/sections/home-areas";
import { Reform } from "@/components/sections/reform";
import { Roles } from "@/components/sections/roles";
import { StatStrip } from "@/components/sections/stat-strip";
import { SITE } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const title = `${SITE.name} · Accounting, payroll, HR and inventory for African businesses`;
  return {
    title: { absolute: title },
    description: SITE.description,
    alternates: { canonical: "/" },
    openGraph: { title, description: SITE.description, url: SITE.url, siteName: SITE.name, type: "website", locale: "en_NG" },
    twitter: { card: "summary", title, description: SITE.description },
  };
}

export default function HomePage() {
  return (
    <main id="top">
      <Hero />
      <StatStrip />
      <AccountingArea />
      <PayrollArea />
      <HrArea />
      <InventoryArea />
      <AnalyticsArea />
      <Roles />
      <Reform />
      <Editions />
      <Engineering />
      <Contact />
    </main>
  );
}
