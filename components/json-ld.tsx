import { weeklyServices } from "@/components/schedules-section";
import { absoluteUrl, siteConfig } from "@/lib/site";

// Closing times are not shown on the page, so they live here.
const openingDays: Record<string, { dayOfWeek: string; closes: string }> = {
  Domingo: { dayOfWeek: "Sunday", closes: "12:00" },
  Martes: { dayOfWeek: "Tuesday", closes: "20:00" },
  Sábado: { dayOfWeek: "Saturday", closes: "17:00" },
};

/** "2:30 PM" -> "14:30" */
function to24h(time: string): string {
  const [, hours, minutes, period] = time.match(/(\d+):(\d+) (AM|PM)/)!;
  const hour = (Number(hours) % 12) + (period === "PM" ? 12 : 0);
  return `${String(hour).padStart(2, "0")}:${minutes}`;
}

const churchJsonLd = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  description: siteConfig.description,
  url: siteConfig.url,
  image: absoluteUrl(siteConfig.ogImagePath),
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.streetAddress,
    addressLocality: siteConfig.address.addressLocality,
    addressRegion: siteConfig.address.addressRegion,
    addressCountry: siteConfig.address.addressCountry,
  },
  sameAs: siteConfig.sameAs,
  openingHoursSpecification: weeklyServices.map((service) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: openingDays[service.day].dayOfWeek,
    opens: to24h(service.time),
    closes: openingDays[service.day].closes,
  })),
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(churchJsonLd) }}
    />
  );
}
