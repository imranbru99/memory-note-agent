import type { Metadata } from "next";
import Link from "next/link";
import { ThinDate } from "@/components/date-chip";
import { prisma } from "@/lib/db";
import { currentMonthKey, monthTitle, todayYmd } from "@/lib/month";
import { publicBrand } from "@/lib/settings";

export const metadata: Metadata = {
  title: "A name, a date, and one sentence",
  description:
    "Kept Line holds ordinary memory as a name, a thin black date, and one sentence. MONTH_COUNT files how many notes fall in the current calendar month.",
};

export default async function HomePage() {
  const brand = await publicBrand();
  const monthKey = currentMonthKey();
  let filing: { count: number; summary: string } | null = null;
  let quotes: Array<{ id: string; name: string; role: string; quote: string }> = [];
  try {
    filing = await prisma.monthFiling.findUnique({
      where: { monthKey },
      select: { count: true, summary: true },
    });
    quotes = await prisma.testimonial.findMany({
      where: { published: true },
      orderBy: { sortOrder: "asc" },
      take: 3,
    });
  } catch {
    filing = null;
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: brand.companyName,
    applicationCategory: "LifestyleApplication",
    description:
      "Kept Line stores a name, a date, and one sentence, then files how many notes fall in the current calendar month.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="wrap stack-lg">
        <section className="hero">
          <div>
            <p className="kicker">{brand.shelfName}</p>
            <h1>A name, a date, and one sentence.</h1>
            <p className="lede">
              Kept Line is a warm stone shelf for ordinary memory. Each note names a person, pins a calendar date, and
              keeps a single sentence. The MONTH_COUNT job files how many of those notes fall in the current calendar
              month.
            </p>
            <div className="cluster">
              <Link className="btn btn-solid" href="/register">
                Open a shelf
              </Link>
              <Link className="btn btn-ghost" href="/how-it-works">
                See how filing works
              </Link>
            </div>
          </div>
          <article className="note-card stack">
            <ThinDate value={todayYmd()} />
            <h2>Ada Voss</h2>
            <p>We walked the long way home because the bakery lights were on.</p>
            <p className="muted">An example line. Your shelf keeps its own names.</p>
          </article>
        </section>

        <section className="grid-3">
          <article className="card">
            <h3>Name</h3>
            <p>The person the sentence is about. A line without a name does not stay on the shelf.</p>
          </article>
          <article className="card">
            <h3>Thin black date</h3>
            <p>The calendar day the sentence belongs to. Future dates are refused. The date stays thin and black on stone.</p>
          </article>
          <article className="card">
            <h3>One sentence</h3>
            <p>One closing mark. No second sentence, no paragraph. The limit is the product.</p>
          </article>
        </section>

        <section className="grid-2">
          <article className="stat">
            <p className="kicker">Filed count</p>
            <b>{filing ? filing.count : "—"}</b>
            <p>{filing ? filing.summary : `${monthTitle(monthKey)} has not been filed yet.`}</p>
            <p className="muted">
              monthEnabled is {brand.monthEnabled ? "on" : "off"}. When it is off, MONTH_COUNT leaves the filed count
              unchanged.
            </p>
          </article>
          <article className="card stack">
            <h2>What the shelf refuses</h2>
            <p>
              If a sentence contains kill myself, suicide, want to die, or end my life, Kept Line does not store it. The
              page shows only: You matter. Contact local emergency services. US 988.
            </p>
            <Link href="/disclaimer">Read the limit</Link>
          </article>
        </section>

        {quotes.length ? (
          <section className="stack">
            <h2>From people who keep one line</h2>
            <div className="grid-3">
              {quotes.map((quote) => (
                <blockquote className="card" key={quote.id}>
                  <p>{quote.quote}</p>
                  <p className="muted">
                    {quote.name}, {quote.role}
                  </p>
                </blockquote>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
