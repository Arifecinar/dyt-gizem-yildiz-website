import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { AboutPageView } from "@/components/pages/AboutPageView";

export function generateStaticParams() {
  return [{ locale: "tr" }];
}

export default async function HakkimdaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "tr") {
    notFound();
  }

  const dict = await getDictionary("tr");
  return <AboutPageView locale="tr" dict={dict.about} />;
}
