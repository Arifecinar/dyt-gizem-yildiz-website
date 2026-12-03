import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { ServicesPageView } from "@/components/pages/ServicesPageView";

export function generateStaticParams() {
  return [{ locale: "tr" }];
}

export default async function HizmetlerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "tr") {
    notFound();
  }

  const dict = await getDictionary("tr");
  return <ServicesPageView locale="tr" dict={dict.services} />;
}
