import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { ContactPageView } from "@/components/pages/ContactPageView";

export function generateStaticParams() {
  return [{ locale: "en" }];
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en") {
    notFound();
  }

  const dict = await getDictionary("en");
  return <ContactPageView locale="en" dict={dict.contact} />;
}
