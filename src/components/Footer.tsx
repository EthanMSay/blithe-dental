import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Patient Forms", href: "/patient-forms" },
  { label: "Contact", href: "/contact" },
  {
    label: "Patient Portal ↗",
    href: "https://ong.identalcloud.com/JadeOngDDS/Patient/_practice/1/Welcome",
    external: true,
  },
];

export function Footer() {
  return (
    <footer className="bg-olive-950 px-6 py-12 text-ivory sm:py-14 lg:px-10">
      <div className="mx-auto grid max-w-[1400px] gap-10 border-t border-ivory/20 pt-8 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-16">
        <div>
          <div className="flex items-center gap-3.5">
            <Image
              src="/photos/jto-logo-footer.png"
              alt="Jade T. Ong, DDS logo"
              width={48}
              height={48}
              className="h-12 w-auto opacity-90"
            />
            <Link
              href="/"
              className="font-display text-2xl leading-none transition-colors hover:text-olive-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
            >
              Jade T. Ong, DDS
            </Link>
          </div>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-olive-100/70">
            Dentistry With A Gentle Touch
          </p>
          <p className="text-sm leading-6 text-ivory/70">
            <span className="block">15243 Vanowen Street, Suite 404</span>
            <span className="block">Van Nuys, CA 91405</span>
            <span className="block">(818) 908-1175</span>
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-4">
            {navigation.map((item) => (
              <li key={item.href}>
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ivory/80 transition-colors hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
                    aria-label="Patient Portal (opens in a new tab)"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="text-sm text-ivory/80 transition-colors hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}