import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Press | Portion Track",
  description:
    "Press resources for Portion Track — media contact, press release, and downloadable brand assets.",
  robots: {
    index: false,
    follow: false,
  },
};

const DOWNLOADS = [
  {
    label: "PortionTrack logo (wordmark)",
    href: "/assets/press/portiontrack_logo_wordmark.png",
    preview: "/assets/press/portiontrack_logo_wordmark.png",
  },
  {
    label: "PortionTrack Journal cover",
    href: "/assets/press/portiontrack-journal-cover.png",
    preview: "/assets/press/portiontrack-journal-cover.png",
  },
  {
    label: "PortionTrack Journal: GLP-1 Edition cover",
    href: "/assets/press/portiontrack-glp1-edition-cover.png",
    preview: "/assets/press/portiontrack-glp1-edition-cover.png",
  },
  {
    label: "PortionTrack Diario (Spanish) cover",
    href: "/assets/press/portiontrack-diario-es-cover.png",
    preview: "/assets/press/portiontrack-diario-es-cover.png",
  },
  {
    label: "PortionTrack Diario: Edición GLP-1 cover",
    href: "/assets/press/portiontrack-glp1-edicion-es-cover.png",
    preview: "/assets/press/portiontrack-glp1-edicion-es-cover.png",
  },
] as const;

export default function PressPage() {
  return (
    <main>
      <section className="bg-gradient-to-b from-brand-blue-soft via-background to-background py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-green">
            Press
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Media resources
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Press materials for Portion Track.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-bold text-foreground">Media contact</h2>
        <p className="mt-3 text-muted">
          For press inquiries, please email{" "}
          <a
            href="mailto:portiontrack@gmail.com"
            className="font-medium text-brand-green hover:underline"
          >
            portiontrack@gmail.com
          </a>
          .
        </p>
      </section>

      <section className="border-y border-border bg-card py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-foreground">Press release</h2>
          <p className="mt-3 leading-relaxed text-muted">
            The official press release will be posted here when it is ready. Check
            back soon, or email the media contact above for the latest materials.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-bold text-foreground">Downloadable images</h2>
        <p className="mt-3 max-w-2xl text-muted">
          Logo and journal covers for media use. Amy&apos;s photo will be added
          here when provided.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DOWNLOADS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              download
              className="group flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex min-h-[160px] items-center justify-center rounded-xl bg-brand-green-soft/40 p-4">
                <Image
                  src={item.preview}
                  alt={item.label}
                  width={200}
                  height={200}
                  className="h-auto max-h-40 w-auto object-contain"
                />
              </div>
              <span className="mt-4 text-sm font-semibold text-foreground group-hover:text-brand-green">
                {item.label}
              </span>
              <span className="mt-1 text-xs text-muted">Download</span>
            </a>
          ))}

          <div className="flex flex-col rounded-2xl border border-dashed border-border bg-card/60 p-5">
            <div className="flex min-h-[160px] items-center justify-center rounded-xl bg-muted/10 px-4 text-center text-sm text-muted">
              Amy photo — coming soon
            </div>
            <span className="mt-4 text-sm font-semibold text-foreground">
              Amy Rose Novoa photo
            </span>
            <span className="mt-1 text-xs text-muted">
              Will be added when provided
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
