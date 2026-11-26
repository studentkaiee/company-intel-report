import Link from "next/link";
import { formatSgd } from "@/lib/price";

/** Reads a price in SGD cents from env; null when unset or invalid (the product is then shown as unavailable). */
function priceFromEnv(value: string | undefined): number | null {
  const n = Number(value);
  return Number.isInteger(n) && n >= 50 ? n : null;
}

type Tone = "blue" | "amber";

const TONE = {
  blue: {
    stripe: "border-t-blue",
    iconBg: "bg-blue",
    tick: "bg-blue-soft text-accent",
    priceBox: "bg-blue-tint",
    priceStrong: "text-accent",
    button: "bg-accent text-white hover:bg-[#163a9e]",
  },
  amber: {
    stripe: "border-t-amber",
    iconBg: "bg-amber",
    tick: "bg-amber-soft text-amber-ink",
    priceBox: "bg-amber-tint",
    priceStrong: "text-amber-ink",
    button: "bg-amber text-amber-deep hover:bg-[#e08e06]",
  },
} satisfies Record<Tone, Record<string, string>>;

function CheckCard(props: {
  id: string;
  tone: Tone;
  icon: React.ReactNode;
  title: string;
  audience: string;
  points: string[];
  priceLabel: string;
  priceDetail: string | null;
  href: string;
  cta: string;
}) {
  const t = TONE[props.tone];
  return (
    <article
      id={props.id}
      className={`flex min-w-0 flex-[1_1_360px] flex-col gap-6 rounded-[18px] border-t-[6px] bg-white px-6 pb-8 pt-7 shadow-[0_12px_32px_rgba(14,31,77,0.14)] sm:px-9 sm:pb-9 sm:pt-8 ${t.stripe}`}
    >
      <div className="flex items-center gap-3.5">
        <div className={`flex size-[52px] shrink-0 items-center justify-center rounded-[14px] ${t.iconBg}`}>{props.icon}</div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">{props.title}</h2>
          <p className="mt-0.5 text-sm text-muted">{props.audience}</p>
        </div>
      </div>
      <ul className="flex flex-col gap-3 text-[15px] leading-snug">
        {props.points.map((p) => (
          <li key={p} className="flex items-start gap-2.5">
            <span aria-hidden="true" className={`inline-flex size-[22px] shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${t.tick}`}>
              ✓
            </span>
            {p}
          </li>
        ))}
      </ul>
      <div className={`mt-auto flex flex-wrap items-center justify-between gap-4 rounded-xl px-[18px] py-4 ${t.priceBox}`}>
        <p className="text-sm text-[#3d4452]">
          <strong className={`font-bold ${t.priceStrong}`}>{props.priceLabel}</strong>
          {props.priceDetail ? ` · ${props.priceDetail}` : ""}
        </p>
        {props.priceDetail ? (
          <Link
            href={props.href}
            className={`inline-flex min-h-12 items-center gap-2 rounded-[10px] px-[22px] text-base font-semibold ${t.button}`}
          >
            {props.cta} <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <p className="text-sm text-muted">Not available right now</p>
        )}
      </div>
    </article>
  );
}

const STEPS = [
  { n: 1, title: "Search", text: "Type a company name and pick it from the ACRA registry, or enter a person’s full name.", circle: "bg-blue text-white" },
  { n: 2, title: "Pay securely", text: "Card or PayNow through Stripe. Companies get a free preview first. No account needed.", circle: "bg-amber text-amber-deep" },
  { n: 3, title: "Get a cited PDF", text: "Research takes a few minutes. Every finding links to the court record or page it came from.", circle: "bg-teal-bright text-white" },
];

const SOURCE_GROUPS = [
  { title: "Courts", heading: "text-accent", chip: "bg-blue-soft text-blue-ink", items: ["Singapore Courts", "eLitigation judgments"] },
  {
    title: "Regulators",
    heading: "text-teal",
    chip: "bg-teal-soft text-teal-ink",
    items: ["ACRA", "MAS", "SGX RegCo", "CCCS · PDPC · MOM", "Singapore Police Force"],
  },
  { title: "Sanctions", heading: "text-amber-ink", chip: "bg-amber-soft text-[#7a3a05]", items: ["UN sanctions list", "US OFAC list"] },
];

export default function Home() {
  const companyPrice = priceFromEnv(process.env.REPORT_PRICE_SGD_CENTS);
  const personPrice = priceFromEnv(process.env.PERSON_SCREEN_PRICE_SGD_CENTS);

  return (
    <main>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1080px] px-6 pb-[168px] pt-16 sm:pt-[88px]">
          <p className="mb-4 inline-block rounded-full bg-navy-raised px-3 py-1.5 text-[13px] font-semibold uppercase tracking-[0.06em] text-gold-light">
            Singapore due diligence
          </p>
          <h1 className="max-w-[760px] text-[clamp(36px,6vw,60px)] font-bold leading-[1.05] tracking-[-0.03em]">
            Know who you’re <span className="text-gold">dealing with.</span>
          </h1>
          <p className="mt-5 max-w-[640px] text-[19px] leading-relaxed text-mist">
            Background checks on Singapore companies and individuals, compiled from court, regulator and registry records.
            Every finding links to its source.
          </p>
        </div>
      </section>

      <section aria-label="Choose a check" className="mx-auto -mt-[120px] flex max-w-[1080px] flex-wrap gap-6 px-6 pb-[88px]">
        <CheckCard
          id="company"
          tone="blue"
          icon={
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16" />
              <path d="M15 9h4a1 1 0 0 1 1 1v11" />
              <path d="M3 21h18" />
              <path d="M8 8h3M8 12h3M8 16h3" />
            </svg>
          }
          title="Company report"
          audience="For a supplier, customer or partner"
          points={[
            "ACRA registry facts: UEN, status, address",
            "Litigation and court records in Singapore",
            "UN and OFAC sanctions lists",
            "Products, market, news and risk flags",
          ]}
          priceLabel="Free preview"
          priceDetail={companyPrice ? `full PDF ${formatSgd(companyPrice)}` : null}
          href="/company"
          cta="Check a company"
        />
        <CheckCard
          id="person"
          tone="amber"
          icon={
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#3b2104" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          }
          title="Individual Legal Screen"
          audience="For a director, business partner or client"
          points={[
            "Singapore court judgments and appeals",
            "MAS, SGX and other regulator actions",
            "UN and OFAC sanctions lists",
            "Only a name needed, no NRIC",
          ]}
          priceLabel="PDF report"
          priceDetail={personPrice ? formatSgd(personPrice) : null}
          href="/person-check"
          cta="Screen a person"
        />
      </section>

      <section aria-labelledby="how" className="border-y border-line bg-white">
        <div className="mx-auto max-w-[1080px] px-6 py-[72px]">
          <h2 id="how" className="mb-9 text-[28px] font-semibold tracking-tight">
            How it works
          </h2>
          <ol className="flex flex-wrap gap-8">
            {STEPS.map((s) => (
              <li key={s.n} className="flex min-w-0 flex-[1_1_240px] flex-col gap-3">
                <span aria-hidden="true" className={`inline-flex size-11 items-center justify-center rounded-full text-lg font-bold ${s.circle}`}>
                  {s.n}
                </span>
                <h3 className="text-lg font-semibold">
                  <span className="sr-only">Step {s.n}: </span>
                  {s.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="sources" className="mx-auto max-w-[1080px] px-6 pb-6 pt-[72px]">
        <h2 id="sources" className="mb-2 text-[28px] font-semibold tracking-tight">
          Where we look
        </h2>
        <p className="mb-7 max-w-[620px] text-base text-muted">
          Official Singapore sources are searched first. Social media and forums are never used.
        </p>
        <div className="flex flex-wrap gap-6">
          {SOURCE_GROUPS.map((g) => (
            <div key={g.title} className="flex min-w-0 flex-[1_1_280px] flex-col gap-2.5">
              <h3 className={`text-[13px] font-bold uppercase tracking-[0.06em] ${g.heading}`}>{g.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <li key={i} className={`rounded-full px-3.5 py-2 text-sm font-medium ${g.chip}`}>
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="verify" className="mx-auto max-w-[1080px] px-6 pb-[72px] pt-12">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[18px] bg-teal px-6 py-7 text-white sm:px-8">
          <div className="flex min-w-0 flex-[1_1_420px] items-center gap-4">
            <span aria-hidden="true" className="inline-flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-teal-bright">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <div>
              <h2 id="verify" className="text-[19px] font-semibold">
                Received an Individual Legal Screen?
              </h2>
              <p className="mt-1 text-[15px] text-teal-mist">Check its verification code to confirm it hasn’t been altered.</p>
            </div>
          </div>
          <Link
            href="/verify"
            className="inline-flex min-h-12 items-center rounded-[10px] bg-white px-5 text-[15px] font-semibold text-teal-ink hover:bg-teal-mist"
          >
            Verify a report
          </Link>
        </div>
      </section>
    </main>
  );
}
