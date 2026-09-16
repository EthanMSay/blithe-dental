import type { Metadata } from "next";
import Link from "next/link";

import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "About Blithe Dental | Jade T. Ong, DDS",
  description:
    "Learn about Blithe Dental and Dr. Jade T. Ong in Van Nuys, California, with a gentle, personal approach to care.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-ivory">
        <section className="mx-auto max-w-[1400px] px-6 py-16 sm:py-20 lg:px-10 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div
              aria-label="Dr. Ong portrait placeholder"
              className="relative min-h-[24rem] overflow-hidden bg-stone-200 sm:min-h-[30rem] lg:min-h-[38rem]"
            >
              <div aria-hidden="true" className="absolute inset-5 border border-ivory sm:inset-8" />
              <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 border border-olive-800/35 sm:h-72 sm:w-72" />
              <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 border border-ivory sm:h-52 sm:w-52" />

              <div className="absolute left-8 top-8 border border-olive-900/55 px-3 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-olive-950">
                DR. ONG PORTRAIT
              </div>

              <div className="absolute bottom-8 left-8 border-l-2 border-olive-800 pl-4 sm:bottom-12 sm:left-12">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-600">
                  Photography coming soon
                </p>
              </div>
            </div>

            <div className="max-w-xl">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-stone-600">
                Meet Dr. Jade T. Ong
              </p>
              <h1 className="font-display text-[clamp(3rem,5vw,5rem)] leading-[0.96] text-olive-950">
                Dentistry centered around the person.
              </h1>
              <p className="mt-8 max-w-lg text-lg leading-8 text-charcoal/75">
                At Blithe Dental, Dr. Jade T. Ong approaches dental care with an
                emphasis on thoughtful communication, personal attention, and a
                gentle experience.
              </p>
              <p className="mt-6 max-w-lg text-base leading-7 text-charcoal/75">
                The practice is guided by “Dentistry With A Gentle Touch,” a simple
                approach that centers clear communication, welcoming care, and a
                patient experience designed to feel calm and personal.
              </p>
            </div>
          </div>

          <div className="mt-14 border-t border-stone-300 pt-8 lg:mt-16 lg:pt-10">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-600">
                Our approach
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.5rem,4vw,4rem)] leading-[0.98] text-olive-950">
                Thoughtful communication and welcoming care.
              </h2>
              <p className="mt-6 text-lg leading-8 text-charcoal/75">
                Every visit is shaped by clear communication, personal attention, and
                a gentle approach that helps patients feel comfortable from the moment
                they arrive.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-stone-300 pt-8 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center bg-olive-900 px-5 text-sm font-semibold text-ivory transition-colors hover:bg-olive-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
            >
              Contact Our Office
            </Link>
            <Link
              href="/services"
              className="inline-flex min-h-12 items-center justify-center border border-olive-900 px-5 text-sm font-semibold text-olive-950 transition-colors hover:bg-olive-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
            >
              Explore Services
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
