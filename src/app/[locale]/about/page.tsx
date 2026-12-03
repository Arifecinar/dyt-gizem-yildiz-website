import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { AboutPageView } from "@/components/pages/AboutPageView";

export function generateStaticParams() {
  return [{ locale: "en" }];
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en") {
    notFound();
  }

  const dict = await getDictionary("en");
  return <AboutPageView locale="en" dict={dict.about} />;
}
