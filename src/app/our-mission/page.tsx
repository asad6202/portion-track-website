import type { Metadata } from "next";
import Link from "next/link";
import { StoreBadges } from "@/components/StoreBadges";

export const metadata: Metadata = {
  title: "Our Mission | Portion Track",
  description:
    "Discover healthy eating habits with Portion Track. Learn sustainable eating and balanced portions to create healthier habits that last!",
  openGraph: {
    title: "Our Mission | Portion Track",
    description:
      "The Nutrition App to Build Healthy Eating Habits One Portion at a Time.",
    url: "https://portiontrack.com/our-mission",
    siteName: "Portion Track",
    type: "website",
  },
};

const principles = [
  {
    title: "Portions, Not Calories",
    description:
      "We believe balanced portions create healthier habits without the burden of calorie counting. Small, consistent changes create lasting success, and healthy eating should fit into everyday life, not just a diet.",
    icon: "🍎",
    accent: "bg-brand-green-soft text-brand-green border-brand-green/20",
    badge: "Balanced Eating",
  },
  {
    title: "Progress, Not Perfection",
    description:
      "We encourage better choices, not guilt or judgment. Every meal is an opportunity to move forward. PortionTrack supports real people with real schedules, real families and real meals.",
    icon: "🍎",
    accent: "bg-brand-blue-soft text-brand-blue border-brand-blue/20",
    badge: "Sustainable Habit",
  },
  {
    title: "Simplicity First",
    description:
      "Healthy eating should be easy to understand, simple to follow and enjoyable. Every feature and every page should reduce friction, minimize unnecessary steps and make the experience easier, not more complicated.",
    icon: "🍎",
    accent: "bg-brand-green-soft text-brand-green border-brand-green/20",
    badge: "Zero Friction",
  },
  {
    title: "Paper, App or Both",
    description:
      "Healthy habits shouldn’t depend on a device. The PortionTrack app and journals use the same simple method, so people can choose what fits their life, or use both.",
    icon: "🍎",
    accent: "bg-brand-blue-soft text-brand-blue border-brand-blue/20",
    badge: "App + Journals",
  },
  {
    title: "Privacy Matters",
    description:
      "Privacy is a core value. The app has no required accounts, keeps food logs on the user’s device, and collects only what is needed to provide a great experience. No ads, no tracking, and no selling personal data. Privacy is a feature, not an afterthought.",
    icon: "🍎",
    accent: "bg-brand-green-soft text-brand-green border-brand-green/20",
    badge: "Privacy-First",
  },
  {
    title: "Fair and Transparent",
    description:
      "One app subscription unlocks every available feature: no premium tiers, add-ons or hidden paywalls. Every journal is complete on its own, with nothing to upsell. Every feature and page provides meaningful value and helps people build healthier habits.",
    icon: "🍎",
    accent: "bg-brand-blue-soft text-brand-blue border-brand-blue/20",
    badge: "Transparent Pricing",
  },
  {
    title: "Coach-Created, Provider-Friendly",
    description:
      "PortionTrack is created by a Certified Integrative Nutrition Health Coach. It supports, and never replaces, the guidance of a person’s own healthcare provider, including for people taking GLP-1 medications.",
    icon: "🍎",
    accent: "bg-brand-green-soft text-brand-green border-brand-green/20",
    badge: "Coach-Created",
  },
];

export default function OurMissionPage() {
  return (
    <>
      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-brand-green-soft/60 via-background to-background py-16 sm:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-green/10 via-transparent to-transparent pointer-events-none" />
          <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-green">
              <span>🌱</span> Our Mission & Vision
            </span>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Helping people build healthier habits,{" "}
              <span className="bg-gradient-to-r from-brand-green to-brand-blue bg-clip-text text-transparent">
                one portion at a time
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              Through a simple app and 90-day journals created by a Certified
              Integrative Nutrition Health Coach, PortionTrack helps people build
              balanced eating habits without counting calories, whatever their
              goal.
            </p>

            <div className="mt-8 flex justify-center">
              <StoreBadges />
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Our Mission Card */}
            <div className="relative overflow-hidden rounded-3xl border border-brand-green/20 bg-card p-8 shadow-sm transition-all hover:shadow-md sm:p-10">
              <div className="absolute top-0 right-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-brand-green-soft/50 blur-2xl pointer-events-none" />
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green-soft text-3xl text-brand-green">
                🎯
              </div>
              <h2 className="mt-6 text-2xl font-bold text-foreground sm:text-3xl">
                Our Mission
              </h2>
              <p className="mt-3 text-lg font-medium text-brand-green">
                Helping people build healthier habits, one portion at a time.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                Through a simple app and 90-day journals created by a Certified
                Integrative Nutrition Health Coach, PortionTrack helps people
                build balanced eating habits without counting calories, whatever
                their goal. We believe healthy eating should be simple,
                realistic, sustainable and enjoyable, and that small daily habits
                support health and longevity.
              </p>
            </div>

            {/* Our Vision Card */}
            <div className="relative overflow-hidden rounded-3xl border border-brand-blue/20 bg-card p-8 shadow-sm transition-all hover:shadow-md sm:p-10">
              <div className="absolute top-0 right-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-brand-blue-soft/50 blur-2xl pointer-events-none" />
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-blue-soft text-3xl text-brand-blue">
                🚀
              </div>
              <h2 className="mt-6 text-2xl font-bold text-foreground sm:text-3xl">
                Our Vision
              </h2>
              <p className="mt-3 text-lg font-medium text-brand-blue">
                Lifelong healthy habits, without diet complexity or guilt.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                To empower people around the world to build lifelong healthy
                eating habits without the complexity, guilt or restrictions of
                traditional diets, in the format and language that works for
                them. We believe everyone deserves access to simple, effective
                nutrition tools at a fair and transparent price.
              </p>
            </div>
          </div>
        </section>

        {/* Core Principles Section */}
        <section className="bg-gradient-to-b from-background via-brand-blue-soft/30 to-background py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="rounded-full bg-brand-blue-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-blue">
                Guiding Values
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Our Core Principles
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                The values that guide everything we design and build at Portion
                Track.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {principles.map((p) => (
                <article
                  key={p.title}
                  className="group relative flex flex-col justify-between rounded-2xl border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-background text-2xl shadow-xs">
                        {p.icon}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${p.accent}`}
                      >
                        {p.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold tracking-tight text-foreground">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {p.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action Banner */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-green via-brand-green-light to-brand-blue p-8 text-center text-white shadow-xl sm:p-12">
            <div className="relative z-10 mx-auto max-w-2xl">
              <h3 className="text-2xl font-extrabold sm:text-4xl">
                Start Building Healthy Eating Habits Today
              </h3>
              <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
                Start building healthy eating habits today — with balanced
                portions, GLP-1 Support, and no calorie counting.
              </p>
              <div className="mt-8 flex justify-center">
                <StoreBadges />
              </div>
            </div>
          </div>

          <div className="mt-10">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm font-semibold text-brand-green hover:underline"
            >
              <span>←</span> Back to home
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
