import type { Metadata } from "next";
import Link from "next/link";

import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Patient Forms | Blithe Dental | Jade T. Ong, DDS",
  description:
    "Download patient forms for Blithe Dental in Van Nuys, California, including available English and Spanish documents.",
};

const englishForms = [
  {
    label: "New Patient Information",
    href: "/forms/New Patient Form.pdf",
  },
  {
    label: "HIPAA",
    href: "/forms/HIPAA-ENGLISH.pdf",
  },
  {
    label: "Financial Policy",
    href: "/forms/Financial policy.pdf",
  },
  {
    label: "Patient General Consent Form",
    href: "/forms/Patient General Consent Form.pdf",
  },
  {
    label: "Cancellation Policy",
    href: "/forms/Cancellation Policy.pdf",
  },
];

const spanishForms = [
  {
    label: "Formulario de Paciente Nuevo",
    href: "/forms/New Patient Form Spanish.pdf",
  },
  {
    label: "HIPAA",
    href: "/forms/HIPAA-SPANISH.pdf",
  },
  {
    label: "Política Financiera",
    href: "/forms/Financial Policy - Spanish.pdf",
  },
  {
    label: "Consentimiento Informado",
    href: "/forms/Patient General Consent Form Spanish.pdf",
  },
  {
    label: "Política de Cancelación",
    href: "/forms/Cancellation Policy Spanish.pdf",
  },
];

export default function PatientFormsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-ivory">
        <section className="mx-auto max-w-[1400px] px-6 py-16 sm:py-20 lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-stone-600">
              Patient Forms
            </p>
            <h1 className="font-display text-[clamp(3rem,5vw,5rem)] leading-[0.96] text-olive-950">
              Everything you need before your visit.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-charcoal/75">
              Patients can register online through our secure patient portal or
              download and complete the available forms before their visit.
            </p>

            <div className="mt-8 flex flex-col items-start gap-3">
              <a
                href="https://ong.identalcloud.com/JadeOngDDS/Patient/_practice/1/Registration"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-olive-900 px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-olive-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
              >
                Register Online
                <span aria-hidden="true">↗</span>
              </a>

              <p className="text-sm leading-6 text-charcoal/65">
                Complete your patient registration securely through iDentalSoft.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-olive-900 px-6 py-16 text-ivory sm:py-20 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-[1400px]">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-olive-100/75">
                English forms
              </p>
            </div>

            <div className="mt-8 border-t border-ivory/20">
              <ul className="divide-y divide-ivory/20">
                {englishForms.map(({ label, href }) => (
                  <li key={href} className="py-5 lg:py-6">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h2 className="font-display text-[clamp(1.8rem,3vw,2.5rem)] leading-tight text-ivory">
                          {label}
                        </h2>
                      </div>

                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center justify-center border border-ivory/60 px-4 text-sm font-semibold text-ivory transition-colors hover:bg-ivory/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
                      >
                        View PDF ↗
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {spanishForms.length > 0 ? (
          <section className="bg-ivory px-6 py-16 sm:py-20 lg:px-10 lg:py-24">
            <div className="mx-auto max-w-[1400px]">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-600">
                  Formularios en español
                </p>
              </div>

              <div className="mt-8 border-t border-stone-300">
                <ul className="divide-y divide-stone-300">
                  {spanishForms.map(({ label, href }) => (
                    <li key={href} className="py-5 lg:py-6">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <h2 className="font-display text-[clamp(1.8rem,3vw,2.5rem)] leading-tight text-olive-950">
                            {label}
                          </h2>
                        </div>

                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center justify-center border border-olive-900 px-4 text-sm font-semibold text-olive-950 transition-colors hover:bg-olive-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
                        >
                          Ver PDF ↗
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ) : null}

        <section className="bg-olive-100 px-6 py-16 sm:py-20 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-[1400px]">
            <div className="max-w-3xl border-t border-stone-300 pt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-600">
                Need help?
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.5rem,4vw,4rem)] leading-[0.98] text-olive-950">
                Questions about your forms?
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-charcoal/75">
                Contact our office if you need help with the forms or have questions
                before your visit.
              </p>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center bg-olive-900 px-5 text-sm font-semibold text-ivory transition-colors hover:bg-olive-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
                >
                  Contact Our Office
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
