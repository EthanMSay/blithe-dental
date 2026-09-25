import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Patient Forms", href: "/patient-forms" },
  { label: "Contact", href: "/contact" },
];

function NavigationLinks() {
  return (
    <>
      {navigation.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="text-sm font-medium tracking-[0.02em] text-olive-950 transition-colors hover:text-olive-700"
        >
          {item.label}
        </a>
      ))}
    </>
  );
}

export function Header() {
  return (
    <header className="relative z-10 border-b border-stone-300/70 bg-ivory/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/" className="group flex items-center gap-3" aria-label="Jade T. Ong, DDS home">
          <Image
            src="/photos/jto-logo.jfif"
            alt="Jade T. Ong, DDS logo"
            width={32}
            height={32}
            className="h-8 w-auto shrink-0"
          />
          <span className="flex flex-col">
            <span className="font-display text-[1.45rem] leading-none text-olive-950 transition-colors group-hover:text-olive-700">
              Jade T. Ong, DDS
            </span>
            <span className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-stone-600">
              Dentistry With A Gentle Touch
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          <NavigationLinks />
          <a
            href="/contact"
            className="ml-2 inline-flex min-h-11 items-center justify-center bg-olive-900 px-5 text-sm font-semibold text-ivory transition-colors hover:bg-olive-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
          >
            Request an Appointment
          </a>
        </nav>

        <details className="group relative lg:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 text-sm font-semibold text-olive-950 marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900 [&::-webkit-details-marker]:hidden">
            Menu
            <span aria-hidden="true" className="flex w-5 flex-col gap-1.5">
              <span className="h-px w-full bg-olive-950" />
              <span className="h-px w-full bg-olive-950" />
            </span>
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 top-14 flex min-w-52 flex-col gap-5 border border-stone-300 bg-ivory p-5 shadow-[0_12px_30px_rgba(45,55,37,0.12)]"
          >
            <NavigationLinks />
            <a
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center bg-olive-900 px-4 text-sm font-semibold text-ivory transition-colors hover:bg-olive-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
            >
              Request an Appointment
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}