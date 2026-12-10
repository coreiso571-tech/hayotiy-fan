import { ExternalLink, GraduationCap, Send, Terminal } from 'lucide-react';

export function AuthorCard() {
  return (
    <section
      id="muallif"
      aria-labelledby="author-heading"
      className="mt-14 relative rounded-2xl p-[1px] bg-gradient-to-r from-indigo-500/45 via-cyan-400/35 to-purple-500/45 shadow-[0_0_40px_rgba(99,102,241,0.12)]"
    >
      <div className="bg-[#0B1120]/95 backdrop-blur-xl rounded-[15px] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          {/* Developer Monogram Avatar */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-900 border border-indigo-500/40 flex items-center justify-center shrink-0 shadow-[0_0_24px_rgba(99,102,241,0.25)]">
            <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-indigo-300">
              AM
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#94A3B8]">
              <span className="text-indigo-400 font-semibold">Muallif haqida</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-emerald-400 font-mono">
                <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                Data Science
              </span>
            </div>

            <h2
              id="author-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]"
            >
              Akbarov Muhammadiso
            </h2>

            <p className="text-sm text-[#94A3B8] flex items-start sm:items-center gap-2 leading-relaxed">
              <GraduationCap
                className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5 sm:mt-0"
                aria-hidden="true"
              />
              <span>
                Mirzo Ulug'bek nomidagi muhandislik maktabi{' '}
                <span className="text-slate-500">
                  (School of Engineering named after Mirzo Ulugbek)
                </span>
              </span>
            </p>
          </div>
        </div>

        {/* Telegram Contact CTA */}
        <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-2.5 shrink-0">
          <a
            href="https://t.me/coreiso571"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/45 hover:border-cyan-300 text-cyan-200 hover:text-white text-sm font-semibold transition-all duration-150 shadow-[0_0_20px_rgba(6,182,212,0.18)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Send className="w-4 h-4 text-cyan-300 shrink-0" aria-hidden="true" />
            <span className="font-mono">@coreiso571</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-75 shrink-0" aria-hidden="true" />
          </a>
          <span className="text-xs text-[#94A3B8]">
            Taklif va hamkorlik uchun Telegram orqali bog'laning
          </span>
        </div>
      </div>
    </section>
  );
}
