import type { Metadata } from "next";
import Link from "next/link";

import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Services | Blithe Dental | Jade T. Ong, DDS",
  description:
    "Explore dental services at Blithe Dental in Van Nuys, California, including preventive, restorative, periodontal, and cosmetic care.",
};

const serviceCategories = [
  {
    number: "01",
    title: "Cosmetic Dentistry",
    description:
      "Thoughtful cosmetic care focused on the appearance and confidence of your smile.",
  },
  {
    number: "02",
    title: "Restorations",
    description:
      "Restorative treatment designed to support comfort, function, and long-term oral health.",
  },
  {
    number: "03",
    title: "Periodontal Care",
    description:
      "Care focused on supporting healthy gums and the foundation of your smile.",
  },
  {
    number: "04",
    title: "Preventive Cleaning",
    description:
      "Routine preventive care to help maintain oral health over time.",
  },
];

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-ivory">
        <section className="mx-auto max-w-[1400px] px-6 py-16 sm:py-20 lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-stone-600">
              Our Services
            </p>
            <h1 className="max-w-[14ch] font-display text-[clamp(3rem,5vw,5rem)] leading-[0.96] text-olive-950">
              Care for your smile, at every stage.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-charcoal/75">
              Blithe Dental offers thoughtful care across preventive, restorative,
              periodontal, and cosmetic dental services, with a personal and gentle
              approach to every visit.
            </p>
          </div>
        </section>

        <section className="bg-olive-900 px-6 py-16 text-ivory sm:py-20 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-[1400px]">
            <div className="border-t border-ivory/20">
              <ul className="divide-y divide-ivory/20">
                {serviceCategories.map(({ number, title, description }) => (
                  <li key={title} className="py-8 lg:py-10">
                    <div className="grid gap-6 lg:grid-cols-[12rem_1fr] lg:items-start lg:gap-10">
                      <div className="flex items-start gap-4 lg:block">
                        <span className="text-sm tracking-[0.18em] text-olive-100/70">
                          {number}
                        </span>
                        <h2 className="font-display text-[clamp(2.1rem,4vw,3.2rem)] leading-tight text-ivory">
                          {title}
                        </h2>
                      </div>

                      <p className="max-w-2xl text-base leading-7 text-ivory/80 lg:pt-1.5">
                        {description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-olive-100 px-6 py-16 sm:py-20 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-[1400px]">
            <div className="max-w-3xl border-t border-stone-300 pt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-600">
                Questions about your care?
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.5rem,4vw,4rem)] leading-[0.98] text-olive-950">
                Let&apos;s talk about what you need.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-charcoal/75">
                Reach out to our office with questions or to request an appointment.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center bg-olive-900 px-5 text-sm font-semibold text-ivory transition-colors hover:bg-olive-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
                >
                  Contact Our Office
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center border border-olive-900 px-5 text-sm font-semibold text-olive-950 transition-colors hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
                >
                  Request an Appointment
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
