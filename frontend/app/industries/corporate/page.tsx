import Link from "next/link";

import { generatePageMetadata } from "@/lib/seo/metadata";
import { ROUTES_CONFIG } from "@/lib/seo/routes.config";

export const metadata = generatePageMetadata({
  ...ROUTES_CONFIG["/industries/corporate"],
  path: "/industries/corporate",
});

const services = [
  {
    title: "Internal Investigation Support",
    body: "Forensic, compliance, data, and subject-matter experts for sensitive internal reviews and fact development.",
  },
  {
    title: "Corporate Legal Support",
    body: "Expert placement and advisory support for disputes, claims, regulatory inquiries, and pre-litigation assessment.",
  },
  {
    title: "Cybersecurity & Data Response",
    body: "Investigation support for incidents, account compromise, insider threats, data loss, and security control review.",
  },
  {
    title: "Compliance Advisory",
    body: "Healthcare, AI governance, privacy, and industry-specific compliance experts for program review and remediation.",
  },
  {
    title: "Economic Analysis",
    body: "Damages, lost profits, business interruption, valuation, and financial analysis for corporate claims and disputes.",
  },
  {
    title: "Expert Witness Coordination",
    body: "Specialty-matched expert witnesses for litigation, arbitration, insurance claims, and regulatory matters.",
  },
];

const matters = [
  "Internal investigations",
  "Pre-litigation risk assessment",
  "Data breach and cyber incidents",
  "Employment and workplace disputes",
  "Commercial contract disputes",
  "Regulatory response and remediation",
  "Insurance and claims support",
  "Board and executive-level reporting",
];

const process = [
  {
    step: "01",
    title: "Risk & Scope Review",
    body: "We identify the business issue, legal posture, stakeholders, sensitivity level, data sources, and expert needs.",
  },
  {
    step: "02",
    title: "Specialist Selection",
    body: "Experts are matched by discipline, industry experience, independence, availability, and ability to communicate clearly.",
  },
  {
    step: "03",
    title: "Evidence & Document Review",
    body: "Relevant materials are reviewed through a structured process aligned with privilege, confidentiality, and business needs.",
  },
  {
    step: "04",
    title: "Findings & Advisory Support",
    body: "Findings are organized for legal, risk, compliance, insurance, executive, or board-level use.",
  },
];

const stakeholders = [
  "Corporate legal departments",
  "Risk and compliance teams",
  "Human resources leadership",
  "Information security teams",
  "Claims and insurance teams",
  "Executive leadership",
  "Board committees",
  "Outside counsel",
];

export default function CorporateOrganizationsPage() {
  return (
    <main className="bg-white">
      <section className="relative overflow-hidden bg-[#071225] text-white">
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1800&q=85"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-28"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071225] via-[#071225]/90 to-[#071225]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071225] via-transparent to-transparent" />

        <div className="relative mx-auto grid min-h-[620px] max-w-[1320px] items-center gap-10 px-6 py-20 sm:px-8 lg:grid-cols-[1fr_360px] lg:px-10 xl:px-12">
          <div className="max-w-[850px]">
            <p className="mb-5 text-[11px] font-black uppercase tracking-[0.2em] text-[#C09B5B]">
              Corporate Organizations
            </p>

            <h1
              className="font-serif font-light leading-[1.03] tracking-[-0.01em] text-white"
              style={{ fontSize: "clamp(2.7rem,5vw,5.35rem)" }}
            >
              Expert and forensic support for corporate legal, risk, and compliance teams.
            </h1>

            <p className="mt-7 max-w-[700px] text-[16px] leading-[1.85] text-white/65">
              We help organizations respond to disputes, investigations, data
              incidents, regulatory questions, internal reviews, and complex
              claims with qualified experts and evidence-focused support.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex h-[50px] items-center justify-center bg-[#C09B5B] px-8 text-[11px] font-black uppercase tracking-[0.16em] text-white transition hover:bg-[#8A6D3F]"
              >
                Request Corporate Support
              </Link>

              <Link
                href="/expert-services"
                className="inline-flex h-[50px] items-center justify-center border border-white/20 px-8 text-[11px] font-black uppercase tracking-[0.16em] text-white/75 transition hover:border-[#C09B5B] hover:text-[#C09B5B]"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="border border-white/12 bg-white/[0.045] p-6 backdrop-blur-sm">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#C09B5B]">
              Corporate Focus
            </p>
            <div className="mt-5 space-y-5">
              {[
                ["Legal", "Dispute and claims support"],
                ["Risk", "Investigation and response"],
                ["Compliance", "Review and remediation"],
              ].map(([value, label]) => (
                <div key={label} className="border-t border-white/10 pt-5 first:border-t-0 first:pt-0">
                  <p className="font-serif text-[1.65rem] font-light leading-none text-white">
                    {value}
                  </p>
                  <p className="mt-2 text-[10px] font-black uppercase tracking-[0.14em] text-white/45">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-6 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-10 xl:px-12">
          <div>
            <p className="mb-4 text-[11px] font-black uppercase tracking-[0.18em] text-[#C09B5B]">
              Overview
            </p>
            <h2 className="font-serif text-[clamp(2.05rem,3.3vw,3.2rem)] font-light leading-[1.12] text-[#0B1F3A]">
              Enterprise matters require speed, discretion, and disciplined expertise.
            </h2>
          </div>

          <div className="space-y-5 text-[15px] leading-[1.85] text-[#3D5470] sm:text-base">
            <p>
              Corporate teams often need expert support before a matter becomes
              public litigation. Internal investigations, regulatory inquiries,
              claims, incidents, and board-level issues require careful scoping
              and credible independent analysis.
            </p>
            <p>
              We support legal, risk, compliance, HR, information security, and
              executive teams with vetted experts who can help clarify facts,
              evaluate exposure, support response strategy, and prepare for
              potential disputes.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F6F8] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-10 max-w-[780px]">
            <p className="mb-4 text-[11px] font-black uppercase tracking-[0.18em] text-[#C09B5B]">
              Corporate Support
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] font-light leading-[1.12] text-[#0B1F3A]">
              Expert support for enterprise legal and risk functions.
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((item) => (
              <article key={item.title} className="border border-[#E1E6EF] bg-white p-6 sm:p-7">
                <div className="mb-5 h-px w-10 bg-[#C09B5B]" />
                <h3 className="font-serif text-[1.45rem] font-light leading-snug text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.75] text-[#3D5470]">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-6 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 xl:px-12">
          <div>
            <p className="mb-4 text-[11px] font-black uppercase tracking-[0.18em] text-[#C09B5B]">
              Engagement Types
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] font-light leading-[1.12] text-[#0B1F3A]">
              Support for internal, external, and emerging matters.
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {matters.map((item) => (
              <div key={item} className="flex items-start gap-3 border border-[#E5EAF1] bg-[#F7F9FC] px-4 py-3 text-[13.5px] leading-snug text-[#3D5470]">
                <span className="mt-[6px] h-[5px] w-[5px] shrink-0 rounded-full bg-[#C09B5B]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#071225] py-20 text-white sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-12 max-w-[820px]">
            <p className="mb-4 text-[11px] font-black uppercase tracking-[0.18em] text-[#C09B5B]">
              Process
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.3vw,3.15rem)] font-light leading-[1.12] text-white">
              A practical workflow for sensitive corporate matters.
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <article key={item.step} className="border border-white/[0.08] bg-white/[0.035] p-6">
                <span className="text-[11px] font-black tracking-[0.18em] text-[#C09B5B]">
                  {item.step}
                </span>
                <h3 className="mt-5 text-[1rem] font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.75] text-white/52">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:px-10 xl:px-12">
          <div>
            <p className="mb-4 text-[11px] font-black uppercase tracking-[0.18em] text-[#C09B5B]">
              Stakeholders
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] font-light leading-[1.12] text-[#0B1F3A]">
              Built for the teams responsible for legal and enterprise risk.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.8] text-[#6B82A0]">
              We organize expert support around the people who need to act on
              the findings, whether the audience is counsel, compliance, risk,
              HR, information security, insurers, executives, or the board.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {stakeholders.map((item) => (
              <div key={item} className="border border-[#E5EAF1] bg-white p-5">
                <div className="mb-4 h-px w-8 bg-[#C09B5B]" />
                <p className="text-[13.5px] font-semibold leading-snug text-[#0B1F3A]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#C09B5B]">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-6 py-12 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10 xl:px-12">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-white/75">
              Start a Corporate Matter
            </p>
            <h2 className="mt-3 max-w-[760px] font-serif text-[clamp(1.8rem,3vw,2.5rem)] font-light leading-[1.18] text-white">
              Need expert support for a dispute, investigation, incident, or compliance issue?
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex h-[50px] w-fit items-center justify-center bg-white px-8 text-[11px] font-black uppercase tracking-[0.16em] text-[#0B1F3A] transition hover:bg-[#071225] hover:text-white"
          >
            Request Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}