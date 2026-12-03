import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { OnlinePageView } from "@/components/pages/OnlinePageView";

export function generateStaticParams() {
  return [{ locale: "en" }];
}

export default async function OnlineConsultingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en") {
    notFound();
  }

  const dict = await getDictionary("en");
  return (
    <OnlinePageView
      locale="en"
      dict={dict.online}
      timeline={dict.home.timeline}
      ctaLabel={dict.common.nav.appointmentCta}
    />
  );
}
