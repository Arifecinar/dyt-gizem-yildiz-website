import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { FaqPageView } from "@/components/pages/FaqPageView";

export function generateStaticParams() {
  return [{ locale: "tr" }];
}

export default async function SssPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "tr") {
    notFound();
  }

  const dict = await getDictionary("tr");
  return <FaqPageView locale="tr" dict={dict.faq} />;
}
