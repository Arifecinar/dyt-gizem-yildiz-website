import { notFound } from "next/navigation";
import { CalendarPageView } from "@/components/pages/CalendarPageView";

export function generateStaticParams() {
  return [{ locale: "en" }];
}

export default async function CalendarPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en") {
    notFound();
  }

  return <CalendarPageView locale="en" />;
}
