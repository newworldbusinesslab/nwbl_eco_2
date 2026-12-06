import Link from "next/link";
import type { Metadata } from "next";
import { connection } from "next/server";

export const metadata: Metadata = {
  title: "Free Digital Audit | New World Business Lab",
  description: "A public web presence review for local businesses, from Beach Street.",
};

function getIntakeUrl() {
  const configuredUrl = process.env.NWBL_AUDIT_INTAKE_URL;
  if (!configuredUrl) return null;

  try {
    const url = new URL(configuredUrl);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

export default async function BeachStreetPage() {
  await connection();
  const intakeUrl = getIntakeUrl();

  return (
    <main id="main-content" className="min-h-screen bg-zinc-950 px-6 py-12 text-zinc-100 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-cyan-200 underline">New World Business Lab</Link>
        <p className="mt-10 text-sm font-semibold text-cyan-200">Beach Street Small Business Accelerator</p>
        <h1 className="mt-3 text-4xl font-semibold text-white sm:text-6xl">Free Digital Audit</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
          For storefronts, pop-ups, and independent operators. We review what a customer sees when
          they look you up and show you what to fix first.
        </p>

        <section className="mt-8 rounded-3xl border border-cyan-300/20 bg-cyan-300/5 p-6 sm:p-8" aria-labelledby="request-audit">
          <h2 id="request-audit" className="text-2xl font-semibold text-white">Request an audit</h2>
          <p className="mt-3 leading-7 text-zinc-300">
            Have your business name, a public website or listing, a reply email, and one issue you want help with.
            Share public links and give permission to contact you about your request.
          </p>
          {intakeUrl ? (
            <a href={intakeUrl} className="mt-5 inline-block rounded-2xl bg-cyan-300 px-6 py-3 font-semibold text-zinc-950 hover:bg-cyan-200">
              Open the audit request form
            </a>
          ) : (
            <p className="mt-5 font-medium text-zinc-100">Online audit requests are currently unavailable.</p>
          )}
        </section>

        <section className="mt-10" aria-labelledby="audit-scope">
          <h2 id="audit-scope" className="text-2xl font-semibold text-white">What you get</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-zinc-300">
            <li>A check of the information customers use to find you, such as hours, location, and contact details.</li>
            <li>A review of the steps customers take on a phone to call, book, or request a quote.</li>
            <li>A prioritized recap with fixes you can make yourself or ask us to quote.</li>
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="after-audit">
          <h2 id="after-audit" className="text-2xl font-semibold text-white">What happens after the audit?</h2>
          <p className="mt-3 leading-7 text-zinc-300">
            The audit is free. If you want help implementing a fix, we can send a separate quote
            with the scope and price for your approval.
          </p>
        </section>
      </div>
    </main>
  );
}
