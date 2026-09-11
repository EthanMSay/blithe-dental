import { Header } from "@/components/Header";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex flex-1 flex-col">
        <section className="mx-auto grid w-full max-w-[1400px] items-center gap-14 px-6 py-16 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-10 lg:py-24">
          <div className="animate-rise max-w-2xl">
            <p className="mb-7 text-xs font-semibold uppercase tracking-[0.24em] text-stone-600">
              Welcome to Blithe Dental
            </p>
            <h1 className="max-w-[13ch] font-display text-[clamp(3.5rem,6vw,5.75rem)] leading-[0.94] text-olive-950">
              Dentistry with a gentle touch.
            </h1>
            <p className="mt-8 max-w-lg text-[1.125rem] leading-8 text-charcoal/75">
              Personalized dental care in a calm, welcoming setting, with time and attention given to each patient.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center bg-olive-900 px-6 text-sm font-semibold text-ivory transition-colors hover:bg-olive-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
              >
                Book an Appointment
              </a>
              <a
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center border border-olive-900 px-6 text-sm font-semibold text-olive-950 transition-colors hover:bg-olive-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
              >
                Call Our Office
              </a>
            </div>
            <p className="mt-12 text-sm font-medium tracking-[0.08em] text-stone-600">Van Nuys, California</p>
          </div>

          <div className="animate-rise relative min-h-[24rem] overflow-hidden bg-stone-200 sm:min-h-[32rem] lg:min-h-[39rem]" aria-label="Future practice photography placeholder">
            <div className="absolute inset-5 border border-ivory/70 sm:inset-8" />
            <div className="absolute inset-0 bg-[linear-gradient(125deg,transparent_0%,transparent_48%,rgba(247,244,236,0.22)_48%,rgba(247,244,236,0.22)_49%,transparent_49%),linear-gradient(35deg,transparent_0%,transparent_63%,rgba(54,70,43,0.12)_63%,rgba(54,70,43,0.12)_64%,transparent_64%)]" />
            <div className="absolute bottom-8 left-8 max-w-[13rem] border-l-2 border-olive-800 pl-4 sm:bottom-12 sm:left-12">
              <p className="font-display text-2xl leading-tight text-olive-950">A softer approach to your smile.</p>
              <p className="mt-3 text-xs uppercase tracking-[0.16em] text-stone-600">Practice photography coming soon</p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="experience-heading"
          className="bg-olive-100 px-6 py-20 sm:py-24 lg:px-10 lg:py-28"
        >
          <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <div className="max-w-xl">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-stone-600">
                Dentistry with a gentle touch
              </p>
              <h2
                id="experience-heading"
                className="font-display text-[clamp(2.75rem,5vw,4.75rem)] leading-[0.98] text-olive-950"
              >
                A different kind of dental experience.
              </h2>
              <p className="mt-7 max-w-lg text-lg leading-8 text-charcoal/75">
                We believe dental care should feel comfortable, personal, and welcoming, with thoughtful attention given to each patient.
              </p>
            </div>

            <ul className="grid self-center border-y border-olive-700/30 md:grid-cols-3 md:border-y-0">
              <li className="border-b border-olive-700/30 py-7 md:border-b-0 md:border-r md:px-7 md:py-5 md:first:pl-0">
                <span aria-hidden="true" className="mb-5 block h-2 w-2 bg-olive-800" />
                <h3 className="font-display text-2xl text-olive-950">Gentle care</h3>
                <p className="mt-3 text-sm leading-6 text-charcoal/70">A considered approach that keeps your comfort in view.</p>
              </li>
              <li className="border-b border-olive-700/30 py-7 md:border-b-0 md:border-r md:px-7 md:py-5">
                <span aria-hidden="true" className="mb-5 block h-2 w-2 bg-olive-800" />
                <h3 className="font-display text-2xl text-olive-950">Personal attention</h3>
                <p className="mt-3 text-sm leading-6 text-charcoal/70">Space for your questions, needs, and individual experience.</p>
              </li>
              <li className="py-7 md:px-7 md:py-5 md:last:pr-0">
                <span aria-hidden="true" className="mb-5 block h-2 w-2 bg-olive-800" />
                <h3 className="font-display text-2xl text-olive-950">A welcoming environment</h3>
                <p className="mt-3 text-sm leading-6 text-charcoal/70">A calm setting designed to help you feel at ease.</p>
              </li>
            </ul>
          </div>
        </section>

        <section
          aria-labelledby="doctor-heading"
          className="bg-ivory px-6 py-20 sm:py-24 lg:px-10 lg:py-32"
        >
          <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
            <div
              aria-hidden="true"
              className="relative min-h-[26rem] overflow-hidden bg-stone-200 sm:min-h-[34rem] lg:min-h-[39rem] lg:-translate-y-4"
            >
              <div className="absolute inset-5 border border-ivory sm:inset-8" />
              <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 border border-olive-800/35 sm:h-72 sm:w-72" />
              <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 border border-ivory sm:h-52 sm:w-52" />
              <div className="absolute bottom-8 left-8 border-l-2 border-olive-800 pl-4 sm:bottom-12 sm:left-12">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-600">Dr. Ong portrait</p>
                <p className="mt-2 font-display text-2xl text-olive-950">Photography coming soon</p>
              </div>
            </div>

            <div className="max-w-xl lg:pl-4">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-stone-600">
                Meet Dr. Jade T. Ong
              </p>
              <h2
                id="doctor-heading"
                className="font-display text-[clamp(2.75rem,5vw,4.75rem)] leading-[0.98] text-olive-950"
              >
                Personal care starts with listening.
              </h2>
              <p className="mt-7 max-w-lg text-lg leading-8 text-charcoal/75">
                Dr. Jade T. Ong believes a dental visit should feel personal, comfortable, and unhurried. At Blithe Dental, thoughtful communication and a gentle approach help shape the experience from the moment you arrive.
              </p>
              <a
                href="/about"
                className="mt-9 inline-flex min-h-11 items-center border-b border-olive-900 pb-2 text-sm font-semibold text-olive-950 transition-colors hover:border-olive-700 hover:text-olive-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
              >
                Meet Dr. Ong
              </a>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="services-heading"
          className="bg-olive-900 px-6 py-20 text-ivory sm:py-24 lg:px-10 lg:py-28"
        >
          <div className="mx-auto max-w-[1400px]">
            <div className="max-w-2xl">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-olive-100/75">
                Our services
              </p>
              <h2
                id="services-heading"
                className="font-display text-[clamp(2.75rem,5vw,4.75rem)] leading-[0.98]"
              >
                Care for every stage of your smile.
              </h2>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-ivory/75">
                From routine preventive care to restorative and cosmetic treatment, Blithe Dental focuses on thoughtful, personalized dentistry designed around each patient&apos;s needs.
              </p>
            </div>

            <ul className="mt-16 grid border-t border-ivory/20 md:grid-cols-2">
              <li className="border-b border-ivory/20 py-8 md:pr-10 lg:py-10">
                <span aria-hidden="true" className="text-sm tracking-[0.16em] text-olive-100/65">01</span>
                <h3 className="mt-5 font-display text-3xl">Cosmetic Dentistry</h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-ivory/70">
                  Thoughtful cosmetic care focused on the appearance and confidence of your smile.
                </p>
              </li>
              <li className="border-b border-ivory/20 py-8 md:pl-10 lg:py-10">
                <span aria-hidden="true" className="text-sm tracking-[0.16em] text-olive-100/65">02</span>
                <h3 className="mt-5 font-display text-3xl">Restorations</h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-ivory/70">
                  Restorative treatment designed to support comfort, function, and long-term oral health.
                </p>
              </li>
              <li className="border-b border-ivory/20 py-8 md:pr-10 lg:py-10">
                <span aria-hidden="true" className="text-sm tracking-[0.16em] text-olive-100/65">03</span>
                <h3 className="mt-5 font-display text-3xl">Periodontal Care</h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-ivory/70">
                  Care focused on supporting healthy gums and the foundation of your smile.
                </p>
              </li>
              <li className="border-b border-ivory/20 py-8 md:border-b-0 md:pl-10 lg:py-10">
                <span aria-hidden="true" className="text-sm tracking-[0.16em] text-olive-100/65">04</span>
                <h3 className="mt-5 font-display text-3xl">Preventive Cleaning</h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-ivory/70">
                  Routine preventive care to help maintain oral health over time.
                </p>
              </li>
            </ul>

            <a
              href="/services"
              className="mt-12 inline-flex min-h-11 items-center border-b border-ivory pb-2 text-sm font-semibold text-ivory transition-colors hover:border-olive-100 hover:text-olive-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
            >
              Explore All Services
            </a>
          </div>
        </section>

        <section
          aria-labelledby="experience-detail-heading"
          className="bg-ivory px-6 py-20 sm:py-24 lg:px-10 lg:py-32"
        >
          <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-24">
            <div
              aria-hidden="true"
              className="relative min-h-[20rem] overflow-hidden bg-stone-200 sm:min-h-[28rem] lg:min-h-[34rem]"
            >
              <div className="absolute inset-5 border border-ivory sm:inset-8" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,transparent_49%,rgba(54,70,43,0.1)_49%,rgba(54,70,43,0.1)_50%,transparent_50%),linear-gradient(0deg,transparent_0%,transparent_68%,rgba(247,244,236,0.35)_68%,rgba(247,244,236,0.35)_69%,transparent_69%)]" />
              <div className="absolute bottom-8 left-8 border-l-2 border-olive-800 pl-4 sm:bottom-12 sm:left-12">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-600">Blithe Dental office</p>
                <p className="mt-2 font-display text-2xl text-olive-950">Photography coming soon</p>
              </div>
            </div>

            <div className="max-w-xl">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-stone-600">
                The Blithe Dental experience
              </p>
              <h2
                id="experience-detail-heading"
                className="font-display text-[clamp(2.75rem,5vw,4.75rem)] leading-[0.98] text-olive-950"
              >
                Designed to feel a little more comfortable.
              </h2>
              <p className="mt-7 max-w-lg text-lg leading-8 text-charcoal/75">
                A dental visit can feel easier when you know what to expect. Blithe Dental aims to create a welcoming experience built around clear communication, thoughtful attention, and a gentle approach to care.
              </p>
              <ul className="mt-9 space-y-3 border-t border-stone-300 pt-6 text-sm font-medium text-olive-950">
                <li>Clear communication</li>
                <li>Thoughtful attention</li>
                <li>A gentle approach</li>
              </ul>
              <a
                href="/about"
                className="mt-9 inline-flex min-h-11 items-center border-b border-olive-900 pb-2 text-sm font-semibold text-olive-950 transition-colors hover:border-olive-700 hover:text-olive-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
              >
                Visit Our Office
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
