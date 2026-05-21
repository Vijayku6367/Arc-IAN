interface Story {
  name: string;
  role: string;
  quote: string;
  hours: string;
}

const STORIES: Story[] = [
  {
    name: 'Amelia R.',
    role: 'Cyclist, Brooklyn',
    quote:
      'My morning commute used to give me headaches by week\u2019s end. PureFlow One sits in my bag and the air around me just stays clean.',
    hours: '1,240 hrs worn',
  },
  {
    name: 'Daichi K.',
    role: 'Designer, Tokyo',
    quote:
      'I notice it most at night. Sharper sleep, easier mornings. The hardware disappears \u2014 the result is what stays with you.',
    hours: '860 hrs worn',
  },
  {
    name: 'Priya S.',
    role: 'Architect, Mumbai',
    quote:
      'It travels with me to site visits. Dust, fumes, monsoon mold \u2014 the device handles all of it without ever asking for attention.',
    hours: '2,015 hrs worn',
  },
  {
    name: 'Marcus L.',
    role: 'Father of two, Berlin',
    quote:
      'Kids stopped catching every cough that came through preschool. That\u2019s the proof I needed.',
    hours: '3,402 hrs worn',
  },
];

export function RealStoriesPage() {
  return (
    <main className="min-h-screen bg-white pt-28 sm:pt-32 pb-24 px-5 sm:px-8 md:px-12">
      <header className="max-w-5xl mx-auto mb-12 sm:mb-16">
        <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-gray-600 uppercase mb-2 sm:mb-3">
          Real Stories
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight max-w-3xl">
          The quietest device people own. Until they talk about it.
        </h1>
      </header>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {STORIES.map((s) => (
          <article
            key={s.name}
            className="border border-gray-200 rounded-2xl p-6 sm:p-8 hover:border-gray-900 transition-colors"
          >
            <p className="text-gray-800 text-base sm:text-lg leading-relaxed font-light mb-6">
              &ldquo;{s.quote}&rdquo;
            </p>
            <div className="flex items-center justify-between pt-5 border-t border-gray-100">
              <div>
                <p className="text-sm font-semibold text-gray-900">{s.name}</p>
                <p className="text-xs text-gray-500">{s.role}</p>
              </div>
              <span className="text-[11px] font-medium tracking-wider text-gray-500 uppercase">
                {s.hours}
              </span>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
