interface Plan {
  name: string;
  price: string;
  cadence: string;
  features: string[];
  highlight: boolean;
}

const PLANS: Plan[] = [
  {
    name: 'Solo',
    price: '$29',
    cadence: '/ month, billed annually',
    features: [
      'One PureFlow One device',
      'Replacement filters every 90 days',
      'Companion app for iOS & Android',
      'Free shipping, anywhere',
    ],
    highlight: false,
  },
  {
    name: 'Pair',
    price: '$49',
    cadence: '/ month, billed annually',
    features: [
      'Two PureFlow One devices',
      'Filters every 90 days for both',
      'Travel case included',
      'Priority support and replacements',
    ],
    highlight: true,
  },
  {
    name: 'Family',
    price: '$89',
    cadence: '/ month, billed annually',
    features: [
      'Four PureFlow One devices',
      'Filters every 60 days for all units',
      'Premium travel cases',
      'Dedicated air-quality concierge',
    ],
    highlight: false,
  },
];

export function PlansPage() {
  return (
    <main className="min-h-screen bg-white pt-28 sm:pt-32 pb-24 px-5 sm:px-8 md:px-12">
      <header className="max-w-5xl mx-auto mb-12 sm:mb-16 text-center">
        <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-gray-600 uppercase mb-2 sm:mb-3">
          Plans
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          Clean air, by subscription.
        </h1>
        <p className="text-gray-600 text-base sm:text-lg max-w-xl mx-auto mt-4 leading-relaxed font-light">
          The device, the filters, and the upgrades. Cancel any month — keep the hardware.
        </p>
      </header>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {PLANS.map((p) => {
          const cardClass = p.highlight
            ? 'bg-gray-900 text-white border-gray-900'
            : 'bg-white text-gray-900 border-gray-200';
          const featureColor = p.highlight ? 'text-gray-200' : 'text-gray-600';
          const cadenceColor = p.highlight ? 'text-gray-300' : 'text-gray-500';
          const btnClass = p.highlight
            ? 'bg-white text-gray-900 hover:bg-gray-100'
            : 'bg-gray-900 text-white hover:bg-gray-700';
          return (
            <article
              key={p.name}
              className={`border rounded-2xl p-6 sm:p-8 flex flex-col ${cardClass}`}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold">{p.name}</h2>
                {p.highlight && (
                  <span className="text-[10px] font-semibold tracking-[0.18em] uppercase bg-green-400 text-gray-900 px-2 py-1 rounded-full">
                    Most chosen
                  </span>
                )}
              </div>

              <div className="mb-6">
                <p className="text-4xl sm:text-5xl font-bold tracking-tight">{p.price}</p>
                <p className={`text-xs ${cadenceColor} mt-1`}>{p.cadence}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {p.features.map((f) => (
                  <li key={f} className={`text-sm ${featureColor} leading-relaxed`}>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`mt-auto text-sm font-medium px-5 py-2.5 rounded-full transition-colors ${btnClass}`}
              >
                Choose {p.name}
              </button>
            </article>
          );
        })}
      </div>
    </main>
  );
}
