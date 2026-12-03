import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { OnlinePageView } from "@/components/pages/OnlinePageView";

export function generateStaticParams() {
  return [{ locale: "tr" }];
}

export default async function OnlineDanismanlikPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "tr") {
    notFound();
  }

  const dict = await getDictionary("tr");
  return (
    <OnlinePageView
      locale="tr"
      dict={dict.online}
      timeline={dict.home.timeline}
      ctaLabel={dict.common.nav.appointmentCta}
    />
  );
}
