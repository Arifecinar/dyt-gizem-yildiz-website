import Link from "next/link";
import { Instrument_Sans, Young_Serif } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const youngSerif = Young_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-young-serif",
  display: "swap",
});

export const metadata = {
  title: "404 | Dyt. Gizem Yıldız",
  description: "Aradığınız sayfa bulunamadı / Page not found",
};

export default function GlobalNotFound() {
  return (
    <html
      lang="tr"
      className={`${instrumentSans.variable} ${youngSerif.variable} h-full`}
    >
      <body className="flex min-h-full items-center justify-center bg-paper px-4 py-16 text-ink antialiased">
        <main className="w-full max-w-xl rounded-[5px] border border-line bg-surface p-8 text-center shadow-[4px_4px_0_0_#d9d1bf] sm:p-10">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-olive">
            404
          </p>
          <h1 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">
            Sayfa bulunamadı / Page not found
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Aradığınız sayfa taşınmış veya mevcut olmayabilir. Aşağıdan Türkçe
            veya İngilizce ana sayfaya geçebilirsiniz.
          </p>
          <p className="mt-2 text-base leading-relaxed text-ink-muted">
            The page you requested could not be found. You can continue to the
            Turkish or English home page below.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/tr"
              className="inline-flex items-center justify-center rounded-[4px] border border-olive bg-olive px-5 py-2.5 text-sm font-medium text-surface shadow-[3px_3px_0_0_#23291c] transition-colors hover:bg-olive-hover"
            >
              Türkçe Ana Sayfa
            </Link>
            <Link
              href="/en"
              className="inline-flex items-center justify-center rounded-[4px] border border-ink bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-paper"
            >
              English Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
