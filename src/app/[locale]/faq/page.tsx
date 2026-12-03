import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { FaqPageView } from "@/components/pages/FaqPageView";

export function generateStaticParams() {
  return [{ locale: "en" }];
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en") {
    notFound();
  }

  const dict = await getDictionary("en");
  return <FaqPageView locale="en" dict={dict.faq} />;
}
