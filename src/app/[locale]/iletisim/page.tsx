import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { ContactPageView } from "@/components/pages/ContactPageView";

export function generateStaticParams() {
  return [{ locale: "tr" }];
}

export default async function IletisimPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "tr") {
    notFound();
  }

  const dict = await getDictionary("tr");
  return <ContactPageView locale="tr" dict={dict.contact} />;
}
