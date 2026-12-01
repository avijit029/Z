import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import type { Collection } from "@/lib/services";
import { ServiceCard } from "./ServicePage";

/** Overview page listing every page of a collection, grouped. */
export default function CollectionIndex({ c, title, text }: { c: Collection; title: React.ReactNode; text: string }) {
  return (
    <>
      <Header />
      <main>
        <section className="px-3 pt-3 sm:px-5 sm:pt-4">
          <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(105deg,#eaf1ff_0%,#e3d1ff_40%,#f6d6ef_70%,#ffe3cf_100%)] sm:rounded-[40px]">
            <div className="mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-10 sm:py-20 xl:px-16">
              <nav aria-label="Breadcrumb" className="text-sm text-ink/60 sm:text-[15px]">
                <Link href="/" className="hover:text-brand-violet">Zinopha</Link> <span aria-hidden="true">→</span> <span className="text-ink">{c.name}</span>
              </nav>
              <h1 className="mt-6 max-w-4xl text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.02em] text-ink sm:text-[3.4rem] xl:text-[4.2rem]">{title}</h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg">{text}</p>
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-[1280px] space-y-16 px-5 py-16 sm:px-8 sm:py-20">
          {c.groups.map((g) => {
            const pages = c.pages.filter((s) => s.group === g);
            if (!pages.length) return null;
            return (
              <section key={g} aria-labelledby={`g-${g}`}>
                <h2 id={`g-${g}`} className="flex items-center gap-3 text-2xl font-semibold text-ink sm:text-3xl">
                  <span className="h-6 w-1.5 rounded-full" style={{ background: c.theme(pages[0]).color }} />
                  {g}
                </h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {pages.map((s) => (
                    <li key={s.slug}><ServiceCard s={s} c={c} /></li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}
