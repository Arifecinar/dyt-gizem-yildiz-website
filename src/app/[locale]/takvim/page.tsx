import { notFound } from "next/navigation";
import { CalendarPageView } from "@/components/pages/CalendarPageView";

export function generateStaticParams() {
  return [{ locale: "tr" }];
}

export default async function TakvimPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "tr") {
    notFound();
  }

  return <CalendarPageView locale="tr" />;
}
