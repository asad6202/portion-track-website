import Image from "next/image";
import Link from "next/link";
import { MobileMenu } from "@/components/MobileMenu";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/journals", label: "Journals" },
  { href: "/press", label: "Press" },
  { href: "/our-mission", label: "Our Mission" },
  { href: "/corporate-wellness", label: "Corporate Wellness" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/90 backdrop-blur-md">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4">
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/assets/images/portiontrack_logo_wordmark.png"
            alt="PortionTrack"
            width={220}
            height={205}
            className="h-16 w-auto sm:h-[4.5rem]"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-brand-green-soft hover:text-brand-green sm:px-4 sm:text-[0.9375rem]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <MobileMenu links={navLinks} />
      </div>
    </header>
  );
}
