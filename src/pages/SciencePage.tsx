interface Metric {
  label: string;
  value: string;
  detail: string;
}

const METRICS: Metric[] = [
  { label: 'PM2.5 capture', value: '99.97%', detail: 'HEPA-grade laminated filtration' },
  { label: 'Active draw', value: '1.6 W', detail: 'Brushless micro-impeller, 38 dB(A)' },
  { label: 'Battery', value: '14 h', detail: 'Continuous on standard mode' },
  { label: 'Refresh', value: '60×/min', detail: 'Personal breathing-zone cycles' },
];

export function SciencePage() {
  return (
    <main className="min-h-screen bg-white pt-28 sm:pt-32 pb-24 px-5 sm:px-8 md:px-12">
      <header className="max-w-5xl mx-auto mb-12 sm:mb-16">
        <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-gray-600 uppercase mb-2 sm:mb-3">
          Science
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight max-w-3xl mb-6">
          A small piece of hardware running on stubborn physics.
        </h1>
        <p className="text-gray-600 text-base sm:text-lg max-w-2xl leading-relaxed font-light">
          PureFlow One projects a low-pressure breathing zone toward your face. Air enters through
          a four-stage filter, exits warm and clean, and continuously displaces the volume in front
          of you faster than ambient air can mix back in.
        </p>
      </header>

      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-200 border border-gray-200 rounded-2xl overflow-hidden">
        {METRICS.map((m) => (
          <div key={m.label} className="bg-white p-6 sm:p-8">
            <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-gray-500 uppercase mb-3">
              {m.label}
            </p>
            <p className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">{m.value}</p>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{m.detail}</p>
          </div>
        ))}
      </div>

      <section className="max-w-5xl mx-auto mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
        <div>
          <p className="text-sm font-semibold text-gray-900 mb-3">01 — Filter</p>
          <p className="text-sm text-gray-600 leading-relaxed font-light">
            Four pleated layers trap particulate, then carbon binds VOCs and odor before the air
            reaches the impeller.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900 mb-3">02 — Project</p>
          <p className="text-sm text-gray-600 leading-relaxed font-light">
            A directional nozzle aimed at the breathing zone replaces ambient air with filtered air
            at 60 cycles per minute.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900 mb-3">03 — Sustain</p>
          <p className="text-sm text-gray-600 leading-relaxed font-light">
            On-board sensors throttle draw based on PM2.5 readings so the device runs quiet when
            the room is already clean.
          </p>
        </div>
      </section>
    </main>
  );
}
