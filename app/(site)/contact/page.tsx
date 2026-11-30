import type { Metadata } from "next";
import { CONTACT_EMAIL, MAIN_PHONE, OFFICES, SUPPORT_HOURS } from "@/lib/contact";

export const metadata: Metadata = { title: "Contact us" };

function MailIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-3xl font-semibold tracking-tight">Contact us</h1>
        <p className="mt-2 max-w-xl text-muted">
          Questions about a report, a payment or a refund? Email or call us and we&apos;ll get back to you.
        </p>
      </section>

      <section aria-label="Get in touch" className="flex flex-wrap gap-4">
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="inline-flex min-h-12 items-center gap-2.5 rounded-[10px] bg-accent px-5 text-base font-semibold text-white hover:bg-[#163a9e]"
        >
          <MailIcon />
          {CONTACT_EMAIL}
        </a>
        <a
          href={`tel:${MAIN_PHONE.tel}`}
          className="inline-flex min-h-12 items-center gap-2.5 rounded-[10px] border border-accent bg-white px-5 text-base font-semibold text-accent hover:bg-blue-tint"
        >
          <PhoneIcon />
          {MAIN_PHONE.display}
        </a>
      </section>

      <section aria-labelledby="offices">
        <h2 id="offices" className="mb-4 text-xl font-semibold">
          Our offices
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {OFFICES.map((o) => (
            <li key={o.name} className="flex flex-col gap-3 rounded-xl border border-line bg-white p-5">
              <h3 className="font-semibold">{o.name}</h3>
              <address className="text-sm not-italic leading-relaxed text-muted">
                {o.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <div className="mt-auto flex flex-col gap-1.5 text-sm">
                <a href={`tel:${o.phone.tel}`} className="inline-flex items-center gap-2 text-accent hover:underline">
                  <PhoneIcon />
                  {o.phone.display}
                </a>
                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 text-accent hover:underline">
                  <MailIcon />
                  {CONTACT_EMAIL}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="hours" className="rounded-xl bg-teal-soft p-5">
        <h2 id="hours" className="font-semibold text-teal-ink">
          Support hours
        </h2>
        <p className="mt-1 text-sm text-teal-ink">
          {SUPPORT_HOURS.days}, {SUPPORT_HOURS.hours} (Singapore time)
        </p>
      </section>
    </div>
  );
}
