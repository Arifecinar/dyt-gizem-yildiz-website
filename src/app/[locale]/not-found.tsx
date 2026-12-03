import { getDictionary } from "@/i18n/get-dictionary";
import { NotFoundContent } from "@/components/layout/NotFoundContent";

export default async function LocaleNotFound() {
  const [trDict, enDict] = await Promise.all([
    getDictionary("tr"),
    getDictionary("en"),
  ]);

  return (
    <NotFoundContent
      tr={trDict.common.notFound}
      en={enDict.common.notFound}
    />
  );
}
