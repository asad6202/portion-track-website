import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Press | Portion Track",
  description:
    "Press resources for Portion Track — media contact, press release, and downloadable brand assets.",
  alternates: {
    canonical: "https://portiontrack.com/press",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const DOWNLOADS = [
  {
    label: "Amy Rose Novoa",
    href: "/assets/press/amy-rose-novoa.jpg",
    preview: "/assets/press/amy-rose-novoa.jpg",
  },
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
          <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-brand-green">
            For Immediate Release
          </p>

          <article className="mt-8 space-y-6 text-base leading-relaxed text-muted">
            <h3 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
              PortionTrack Offers a Simpler Way to Eat Well: Portions, Not
              Calories
            </h3>
            <p className="text-foreground/90">
              Founded by Certified Integrative Nutrition Health Coach Amy Rose
              Novoa, PortionTrack pairs a privacy-first app with 90-day guided
              journals, now with GLP-1 support and Spanish editions.
            </p>
            <p>
              <strong className="font-semibold text-foreground">
                DENVER, Colo., December 7, 2026
              </strong>{" "}
              — PortionTrack, a nutrition app built around food-group portions
              instead of calorie counting, today announced GLP-1 support in the
              app and two 90-day guided journals, now available in English and
              Spanish.
            </p>
            <p>
              PortionTrack began with a simple question: what if eating well
              didn’t mean counting calories? Novoa first sketched the answer in
              a spreadsheet in 2015, shaped it through her work as a Certified
              Integrative Nutrition Health Coach, and launched the PortionTrack
              app in early 2026. The app has added features quickly since, and
              now has a companion in print for people who prefer paper or like
              to use both.
            </p>
            <p>
              Why portions instead of calories? A calorie count shows a number,
              but not what someone ate. It’s possible to stay within a calorie
              number and still eat poorly, missing the nutrients that come from
              eating a variety of foods from all the food groups. Tracking
              portions from each food group shows at a glance whether a day’s
              meals are balanced and healthy, without the complicated math.
            </p>
            <p>
              The need is real. Only about 1 in 10 U.S. adults eats enough
              fruits and vegetables, according to the CDC, and an estimated 95%
              of Americans don’t get enough fiber. Small daily habits close
              those gaps and support health and longevity.
            </p>
            <blockquote className="border-l-4 border-brand-green bg-brand-green-soft/40 py-3 pl-4 italic text-foreground">
              “Traditional tracking can feel overwhelming,” said Novoa. “As a
              health coach, I’ve watched people get frustrated weighing food and
              calculating calories. Most diets are too restrictive to keep up,
              so people burn out, quit and blame themselves. It’s not you. It’s
              the diet. PortionTrack simplifies the whole process.”
            </blockquote>
            <p>
              PortionTrack supports whatever a person’s goal is: eating
              healthier, improving nutrition, losing weight, building muscle,
              eating well on a GLP-1, or any other nutrition goal they may have.
              Users can choose a goal and let PortionTrack recommend daily
              portion targets, or set their own to fit their lifestyle. For
              people on a GLP-1, PortionTrack focuses on the nutritional
              importance of making every bite count, alongside care from their
              own provider.
            </p>

            <h4 className="text-lg font-bold text-foreground">
              Inside the app and journals
            </h4>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Daily portion targets for each food group, set to fit each
                person’s goals, with no foods off-limits.
              </li>
              <li>
                Food guides for each group, showing healthy choices to reach for
                and ones to choose less often.
              </li>
              <li>
                Simple daily tracking of portions, water, steps and exercise,
                with progress to look back on.
              </li>
              <li>
                Coaching tips from a Certified Integrative Nutrition Health
                Coach.
              </li>
              <li>
                GLP-1 support that puts protein first, with appetite check-ins
                and guidance for common side effects.
              </li>
              <li>English and Spanish versions available.</li>
            </ul>
            <p>
              The app also offers AI Meal Scan and works on iPhone and Android.
              The journals offer 90 days of guided pages for people who like to
              put pen to paper.
            </p>

            <h4 className="text-lg font-bold text-foreground">
              Privacy, built in from day one
            </h4>
            <p>
              Health and food apps often collect far more data than people
              realize. Many build in third-party tracking and advertising tools.
              A Surfshark review found that 12 of the 15 most popular fitness
              apps share users’ personal data with third parties.
            </p>
            <p>PortionTrack is built with a privacy-first mindset:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>No accounts: there’s no email to sell or spam.</li>
              <li>
                On-device storage: food logs stay on the user’s own device.
              </li>
              <li>
                Photo scans discarded: the optional AI meal scan is analyzed,
                then discarded.
              </li>
              <li>
                No ads and no tracking tools: no third-party tracking or
                advertising tools are built in.
              </li>
              <li>
                No data collected: the App Store and Google Play privacy labels
                both say so.
              </li>
            </ul>
            <blockquote className="border-l-4 border-brand-blue bg-brand-blue-soft/40 py-3 pl-4 italic text-foreground">
              “What you eat is personal, and it should stay that way. There’s
              nothing more annoying than paying for an app and then getting
              spammed or upsold at every turn. With no account, there’s no email
              to spam, and with one subscription that unlocks all the available
              features, there’s nothing to upsell,” said Novoa.
            </blockquote>

            <h4 className="text-lg font-bold text-foreground">Availability</h4>
            <p>
              The PortionTrack app is on the App Store and Google Play with a
              7-day free trial. After that, one subscription, $4.99 a month or
              $39.99 a year, includes every feature, with no tiers, add-ons or
              hidden paywalls. The original PortionTrack Journal and the GLP-1
              Edition are available on Amazon, starting at $14.99.
            </p>

            <h4 className="text-lg font-bold text-foreground">
              About PortionTrack
            </h4>
            <p>
              Based in Denver, PortionTrack began as a simple spreadsheet in
              2015 and launched as an app in early 2026. Its privacy-first app
              and guided journals help people build balanced eating habits that
              last, without counting calories. Learn more at{" "}
              <a
                href="https://portiontrack.com"
                className="font-medium text-brand-green hover:underline"
              >
                portiontrack.com
              </a>
              .
            </p>

            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <Image
                src="/assets/press/amy-rose-novoa.jpg"
                alt="Amy Rose Novoa"
                width={448}
                height={560}
                className="h-36 w-36 shrink-0 rounded-2xl object-cover object-[center_20%] shadow-sm sm:h-40 sm:w-40"
              />
              <div>
                <h4 className="text-lg font-bold text-foreground">
                  About Amy Rose Novoa
                </h4>
                <p className="mt-3">
                  Amy Rose Novoa, MBA, is a Certified Integrative Nutrition Health
                  Coach and the founder of PortionTrack. She has helped clients with
                  a wide range of health goals improve their health through a
                  balanced approach to nutrition and lifestyle.
                </p>
              </div>
            </div>

            <h4 className="text-lg font-bold text-foreground">Media contact</h4>
            <p>
              Amy Novoa, Founder, PortionTrack
              <br />
              <a
                href="mailto:portiontrack@gmail.com"
                className="font-medium text-brand-green hover:underline"
              >
                portiontrack@gmail.com
              </a>
              <br />
              <a
                href="https://portiontrack.com"
                className="font-medium text-brand-green hover:underline"
              >
                portiontrack.com
              </a>
            </p>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-bold text-foreground">
          Downloadable images
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Logo, founder photo, and journal covers for media use.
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
        </div>
      </section>
    </main>
  );
}
