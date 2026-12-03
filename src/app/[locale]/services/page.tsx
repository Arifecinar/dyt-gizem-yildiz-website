import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { ServicesPageView } from "@/components/pages/ServicesPageView";

export function generateStaticParams() {
  return [{ locale: "en" }];
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en") {
    notFound();
  }

  const dict = await getDictionary("en");
  return <ServicesPageView locale="en" dict={dict.services} />;
}
