import Image from "next/image";
import { Header } from "@/components/Header";

const patientReviews = [
  {
    name: "Suzanne Weimer",
    rating: 5,
    text: "I can't say enough about Dr.Ong & her staff. From the moment I walked in I felt welcome. For all the work that was done & still needs to be done, I kept waiting for the pain to hit. It never did! She is so gentle, her staff so comforting, i highly recommend her.",
  },
  {
    name: "Christian Villatoro",
    rating: 5,
    text: "Dr. Ong is one of the most compassionate dentists I’ve ever been to. I needed several cavities filled, and she and her assistant made sure I was comfortable throughout the entire process. I also grind my teeth and had noticed a hole on one of my tooth cusps. Dr. Ong took care of it without hesitation. The entire staff is so welcoming, and I’m truly grateful I found this place!",
  },
  {
    name: "Steve Davis",
    rating: 5,
    text: "Jade is not only our dentist. she became our family and friend. Both my wife and i go to her and absolutely love her, trust her and she is soo good at what she does that is shows in her professional art as a dentist. Her office and staff are also so friendly and professorial, it just makes the whole process so much easier. Thank you Jade and Staff!!!",
  },
];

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
                Request an Appointment
              </a>
              <a
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center border border-olive-900 px-6 text-sm font-semibold text-olive-950 transition-colors hover:bg-olive-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
              >
                Call Our Office
              </a>
            </div>
              <p className="mt-12 text-sm font-medium leading-6 tracking-[0.08em] text-stone-600">
                <span className="block">15243 Vanowen Street, Suite 404</span>
                <span className="block">Van Nuys, California 91405</span>
              </p>
          </div>

          <div className="animate-rise relative min-h-[20rem] overflow-hidden rounded-2xl bg-stone-200 sm:min-h-[26rem] lg:min-h-[30rem]">
            <Image
              src="/photos/blithe-room.jpg"
              alt="Blithe Dental treatment room"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-center"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-5 border border-ivory/70 sm:inset-8" />
          </div>
        </section>

        <section
          aria-labelledby="doctor-heading"
          className="bg-olive-900 px-6 py-20 sm:py-24 lg:px-10 lg:py-28"
        >
          <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
            {/* Blithe Dental team image */}
            <div className="relative min-h-[20rem] overflow-hidden rounded-2xl bg-stone-200 sm:min-h-[26rem] lg:min-h-[30rem]">
              <Image
                src="/photos/blithe-group-1.png"
                alt="The Blithe Dental team"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-center"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-5 border border-ivory/70 sm:inset-8" />
            </div>

            {/* Blithe Dental team content */}
            <div className="max-w-xl lg:pl-4">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-olive-100/75">
                Meet the Blithe Dental Team
              </p>

              <h2
                id="doctor-heading"
                className="font-display text-[clamp(2.75rem,5vw,4.75rem)] leading-[0.98] text-ivory"
              >
                A welcoming team, dedicated to your care.
              </h2>

              <p className="mt-7 max-w-lg text-lg leading-8 text-ivory/75">
                At Blithe Dental, we believe a comfortable dental experience
                begins with the people who care for you. Our team is committed
                to creating a welcoming environment where every patient
                receives thoughtful attention, clear communication, and
                personalized care.
              </p>

              <a
                href="/about"
                className="mt-9 inline-flex min-h-11 items-center border-b border-ivory pb-2 text-sm font-semibold text-ivory transition-colors hover:border-olive-100 hover:text-olive-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
              >
                Get to Know Us
              </a>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="experience-detail-heading"
          className="bg-ivory px-6 py-16 sm:py-20 lg:px-10 lg:py-24"
        >
          <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-24">
            <div className="relative min-h-[18rem] overflow-hidden rounded-2xl bg-stone-200 sm:min-h-[24rem] lg:min-h-[28rem]">
              <Image
                src="/photos/blithe-office.jpg"
                alt="Blithe Dental waiting room"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-center"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-5 border border-ivory/70 sm:inset-8" />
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

        <section className="bg-ivory px-6 py-20 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-12 text-center">
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-olive-900/60">
                Kind Words From Our Patients
              </p>

              <h2 className="font-serif text-3xl leading-tight text-olive-900 sm:text-4xl lg:text-5xl">
                Thoughtful care, shared experiences.
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {patientReviews.map((review, index) => (
                <div
                  key={index}
                  className="flex flex-col rounded-2xl border border-olive-900/15 p-8"
                >
                  <div
                    className="mb-5 text-lg tracking-[0.15em] text-[#B49A67]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {"★".repeat(review.rating)}
                  </div>

                  <p className="mb-8 flex-1 leading-7 text-olive-900/80">
                    &ldquo;{review.text}&rdquo;
                  </p>

                  <p className="text-sm font-medium text-olive-900">
                    {review.name}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-center text-xs tracking-wide text-olive-900/60">
              Patient reviews from Google
            </p>

            <div className="mt-12 text-center">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Jade+T+Ong+DDS+15243+Vanowen+St+Van+Nuys+CA"                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-olive-900 px-7 py-3 text-sm font-medium text-olive-900 transition-colors hover:bg-olive-900 hover:text-ivory"
              >
                Read More Reviews on Google ↗
              </a>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="visit-heading"
          className="bg-olive-100 px-6 py-14 sm:py-16 lg:px-10 lg:py-20"
        >
          <div className="mx-auto grid max-w-[1400px] items-center gap-8 md:grid-cols-[1fr_auto] md:gap-12">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-stone-600">Ready to visit?</p>
              <h2 id="visit-heading" className="font-display text-[clamp(2.5rem,4vw,4rem)] leading-none text-olive-950">
                Ready to plan your visit?
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-charcoal/75">
                Get in touch with Blithe Dental to ask a question or request an appointment.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
              <a
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center bg-olive-900 px-5 text-sm font-semibold text-ivory transition-colors hover:bg-olive-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
              >
                Request an Appointment
              </a>
              <a
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center border border-olive-900 px-5 text-sm font-semibold text-olive-950 transition-colors hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-900"
              >
                Call Our Office
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
