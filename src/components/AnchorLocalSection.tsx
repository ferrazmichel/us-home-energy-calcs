import type { AnchorContent } from "@/data/anchorStateContent";
export default function AnchorLocalSection({ content }: { content: AnchorContent }) {
  return (
    <section className="mt-12 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
      <h2 className="text-xl font-bold text-slate-900">{content.heading}</h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">{content.intro}</p>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
        {content.bullets.map((b) => (<li key={b.slice(0, 40)}>{b}</li>))}
      </ul>
      <p className="mt-4 text-xs text-slate-500">Local program details change frequently; verify current utility tariffs and incentive availability before purchasing.</p>
    </section>
  );
}
