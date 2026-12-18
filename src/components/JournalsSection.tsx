import Image from "next/image";
import { LuluBuyButton } from "@/components/LuluBuyButton";

const AMAZON_BUTTON =
  "inline-flex items-center justify-center rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90";

const ENGLISH_JOURNALS = [
  {
    title: "PortionTrack Journal",
    description:
      "A 90-day coach-guided journal for balanced eating without counting calories.",
    cover: "/assets/images/journals/portiontrack-journal-cover.png",
    amazonUrl: "https://www.amazon.com/dp/B0HS49Y58Y",
    luluCheckoutUrl:
      "https://svc.lulu.com/?items=92c96932-50f0-400c-8e0a-a2b88ff2b761",
    spiralPrice: "$24.99",
  },
  {
    title: "PortionTrack Journal: GLP-1 Edition",
    description:
      "A 90-day coach-guided journal for balanced eating on a GLP-1 medication.",
    cover: "/assets/images/journals/portiontrack-glp1-edition-cover.png",
    amazonUrl: "https://www.amazon.com/dp/B0HRQL1KX4",
    luluCheckoutUrl:
      "https://svc.lulu.com/?items=490ebc11-b69a-4c4d-b332-4bc4143e61fe",
    spiralPrice: "$26.99",
  },
] as const;

const SPANISH_COVERS = [
  {
    title: "PortionTrack Diario",
    cover: "/assets/images/journals/portiontrack-diario-es-cover.png",
    amazonUrl: "https://www.amazon.com/dp/B0HV8LWFNS",
  },
  {
    title: "PortionTrack Diario: Edición GLP-1",
    cover: "/assets/images/journals/portiontrack-glp1-edicion-es-cover.png",
    amazonUrl: "https://www.amazon.com/dp/B0HSLBNSJJ",
  },
] as const;

type JournalsSectionProps = {
  asPage?: boolean;
};

export function JournalsSection({ asPage = false }: JournalsSectionProps) {
  const Heading = asPage ? "h1" : "h2";

  return (
    <section
      id="journals"
      className="border-y border-border bg-gradient-to-b from-brand-green-soft/30 via-background to-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Heading className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            The PortionTrack Journals
          </Heading>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Prefer pen and paper? Use the journals on their own or with the app.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {ENGLISH_JOURNALS.map((journal) => (
            <article
              key={journal.title}
              className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm sm:p-8"
            >
              <Image
                src={journal.cover}
                alt={`${journal.title} cover`}
                width={280}
                height={420}
                className="h-auto w-full max-w-[220px] rounded-lg shadow-md"
              />
              <h3 className="mt-6 text-xl font-semibold text-foreground">
                {journal.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {journal.description}
              </p>
              <div className="mt-6 flex w-full max-w-[18rem] flex-col items-stretch gap-3">
                <a
                  href={journal.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={AMAZON_BUTTON}
                >
                  Get it on Amazon
                </a>
                <LuluBuyButton
                  price={journal.spiralPrice}
                  checkoutUrl={journal.luluCheckoutUrl}
                />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 border-t border-border pt-10">
          <p className="text-center text-base font-semibold text-foreground">
            Also available in Spanish
          </p>
          <div className="mx-auto mt-8 grid max-w-xl gap-8 sm:grid-cols-2">
            {SPANISH_COVERS.map((cover) => (
              <article
                key={cover.title}
                className="flex flex-col items-center text-center"
              >
                <Image
                  src={cover.cover}
                  alt={`${cover.title} cover`}
                  width={160}
                  height={240}
                  className="h-auto w-full max-w-[160px] rounded-md shadow-md"
                />
                <h3 className="mt-3 text-sm font-medium text-foreground">
                  {cover.title}
                </h3>
                <a
                  href={cover.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${AMAZON_BUTTON} mt-4 w-full max-w-[16rem]`}
                >
                  Get it on Amazon
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
