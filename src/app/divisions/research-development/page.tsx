import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Research & Development | New World Business Lab",
  description: "Research programs, evidence standards, and milestones at New World Business Lab.",
};

const programs = [
  {
    title: "Quantum Theory",
    status: "Active investigation",
    scope: "Quantum63 studies candidate quantum constructions and resource costs. Inversion Atlas studies binary inversion, digit geometry, and a four-qubit measurement example.",
    milestone: "Replay finite results against fixed specifications, compare with prior work, and define a measurable baseline before hardware evaluation.",
    href: "https://nwbl-inversion-atlas.kapuai.chatgpt.site",
  },
  {
    title: "Agent Governance",
    status: "Next in queue",
    scope: "Evaluate scoped permissions, human approvals, audit trails, escalation, and recovery across agent platforms.",
    milestone: "Use synthetic cases to test approval, denial, revocation, handoff, and replay before a pilot.",
  },
  {
    title: "Ancient Technology",
    status: "Scoping",
    scope: "Study documented materials, construction methods, and instruments in their local context.",
    milestone: "Choose one documented technique, assemble sources, and define a reconstruction with a measurable outcome.",
  },
  {
    title: "Ancient Cultures",
    status: "Scoping",
    scope: "Study calendars, texts, symbols, and cultural practices using dated records and community-informed interpretation.",
    milestone: "Record provenance, translation variants, and permissions before drawing comparisons across traditions.",
  },
  {
    title: "Comparative Traditions and Prophecy",
    status: "Exploratory",
    scope: "Document source traditions and register specific, testable propositions where the available records support them.",
    milestone: "Date each proposition, define observations that could disconfirm it, and record ambiguous or contrary outcomes.",
  },
  {
    title: "Signal Processing",
    status: "Controlled validation",
    scope: "Evaluate compression, fidelity, and false-positive rates across defined datasets.",
    milestone: "Reproduce measurements on held-out data with frozen thresholds and a documented baseline.",
  },
  {
    title: "Defensive AI Security",
    status: "Research backlog",
    scope: "Assess defensive controls, oversight, and incident response for agent systems.",
    milestone: "Review authorized defensive scenarios and measure whether detection and response controls work.",
  },
];

export default function ResearchDevelopmentPage() {
  return (
    <main id="main-content" className="min-h-screen bg-zinc-950 px-6 py-12 text-zinc-100 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-cyan-200 underline">New World Business Lab</Link>
        <h1 className="mt-10 text-4xl font-semibold text-white sm:text-6xl">Research &amp; Development</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-300">
          We develop and test claims in mathematics, engineering, and historical research.
          Each program records the evidence needed to advance.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {programs.map((program) => (
            <article key={program.title} className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
              <p className="text-sm font-semibold text-cyan-200">{program.status}</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">{program.title}</h2>
              <p className="mt-3 leading-7 text-zinc-300">{program.scope}</p>
              <p className="mt-3 leading-7 text-zinc-300"><strong className="text-white">Next milestone.</strong> {program.milestone}</p>
              {program.href && <a href={program.href} className="mt-4 inline-block text-cyan-200 underline">Explore Inversion Atlas</a>}
            </article>
          ))}
        </div>
        <section className="mt-12" aria-labelledby="evidence">
          <h2 id="evidence" className="text-2xl font-semibold text-white">How we review evidence</h2>
          <p className="mt-3 max-w-3xl leading-7 text-zinc-300">
            We record the claim, source, assumptions, baseline, and how it could fail. Reviews distinguish
            a conjecture, a finite check, a formal proof, and a replicated measurement. Release follows independent
            review and approval for the underlying materials.
          </p>
        </section>
      </div>
    </main>
  );
}
