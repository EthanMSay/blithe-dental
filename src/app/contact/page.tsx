import type { Metadata } from "next";

import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Contact Blithe Dental | Jade T. Ong, DDS",
  description:
    "Contact Jade T. Ong, DDS, Inc. in Van Nuys, California to ask a question or request an appointment.",
};

const googleMapsHref =
  "https://www.google.com/maps/search/?api=1&query=15243+Vanowen+Street,+Suite+404,+Van+Nuys,+CA+91405";

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-ivory">
        <section className="mx-auto max-w-[1400px] px-6 py-16 sm:py-20 lg:px-10 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.92fr] lg:items-start">
            <div className="max-w-xl">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-stone-600">
                Contact Blithe Dental
              </p>
              <h1 className="font-display text-[clamp(3rem,5vw,5rem)] leading-[0.96] text-olive-950">
                We&apos;d be happy to hear from you.
              </h1>
              <p className="mt-8 max-w-lg text-lg leading-8 text-charcoal/75">
                Contact our office to ask a question or request an appointment.
              </p>

              <div className="mt-10 border-t border-stone-300 pt-8">
                <p className="text-sm font-medium uppercase tracking-[0.18em] text-stone-600">
                  Appointment guidance
                </p>
                <p className="mt-4 max-w-md text-base leading-7 text-charcoal/75">
                  Call our office to request an appointment or speak with our team.
                </p>
              </div>
            </div>

            <div className="lg:pt-3">
              <address className="not-italic">
                <div className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-600">
                    Contact
                  </p>
                  <h2 className="mt-4 font-display text-[clamp(2.4rem,4vw,3.2rem)] leading-tight text-olive-950">
                    Jade T. Ong, DDS, Inc.
                  </h2>
                </div>

                <div className="space-y-6 border-t border-stone-300 pt-7">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.16em] text-stone-600">
                      Address
                    </p>
                    <p className="mt-3 text-base leading-7 text-charcoal/75">
                      <span className="block">15243 Vanowen Street, Suite 404</span>
                      <span className="block">Van Nuys, CA 91405</span>
                    </p>
                  </div>

                  <div className="grid gap-5">
                    {/* Phone */}
                    <div>
                      <p className="mb-2 text-sm font-medium uppercase tracking-[0.16em] text-stone-600">
                        Phone
                      </p>
                      <a
                        href="tel:+18189081175"
                        className="inline-flex min-h-12 w-full items-center justify-center gap-3 bg-olive-900 px-5 py-3 text-base font-semibold text-ivory transition-colors hover:bg-olive-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
                      >
                        <span aria-hidden="true">☎</span>
                        (818) 908-1175
                      </a>
                    </div>

                    {/* Email */}
                    <div>
                      <p className="mb-2 text-sm font-medium uppercase tracking-[0.16em] text-stone-600">
                        Email
                      </p>
                      <a
                        href="mailto:staff@blithedental.com"
                        className="inline-flex min-h-12 w-full items-center justify-center gap-3 border border-olive-900 px-5 py-3 text-base font-semibold text-olive-950 transition-colors hover:bg-olive-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
                      >
                        <span aria-hidden="true">✉</span>
                        staff@blithedental.com
                      </a>
                    </div>
                  </div>

                  <div className="border-t border-stone-300 pt-6">
                    <p className="text-sm font-medium uppercase tracking-[0.16em] text-stone-600">
                      Fax
                    </p>
                    <p className="mt-3 text-base text-charcoal/75">(855) 978-1603</p>
                  </div>

                  <a
                    href={googleMapsHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-11 items-center border-b border-olive-900 pb-2 text-sm font-semibold text-olive-950 transition-colors hover:border-olive-700 hover:text-olive-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
                  >
                    Get Directions
                  </a>
                </div>
              </address>
            </div>
          </div>
        </section>

        <section className="border-t border-stone-300 bg-olive-50 px-6 py-16 sm:py-20 lg:px-10 lg:py-24">
          <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-600">
                Visit Our Office
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.6rem,4vw,4rem)] leading-[0.98] text-olive-950">
                Find us in Van Nuys.
              </h2>
              <p className="mt-6 text-base leading-7 text-charcoal/75">
                Jade T. Ong, DDS, Inc.<br />
                15243 Vanowen Street, Suite 404<br />
                Van Nuys, CA 91405
              </p>

              <a
                href={googleMapsHref}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-8 inline-flex min-h-12 items-center justify-center bg-olive-900 px-5 text-sm font-semibold text-ivory transition-colors hover:bg-olive-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
              >
                Get Directions
              </a>
            </div>

            <div className="min-h-[340px] border border-stone-300 bg-ivory/60">
              <iframe
                title="Map to Jade T. Ong, DDS, Inc. in Van Nuys, California"
                src="https://www.google.com/maps?q=15243+Vanowen+Street,+Suite+404,+Van+Nuys,+CA+91405&z=15&output=embed"
                className="h-full min-h-[340px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
