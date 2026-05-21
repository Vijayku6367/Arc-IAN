import { useState } from 'react';

export function ReachUsPage() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-white pt-28 sm:pt-32 pb-24 px-5 sm:px-8 md:px-12">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16">
        <section>
          <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-gray-600 uppercase mb-2 sm:mb-3">
            Reach Us
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Hardware questions, sleep questions, anything else.
          </h1>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed font-light mb-10">
            A small team answers every message. Expect a reply within one working day.
          </p>

          <dl className="space-y-6">
            <div>
              <dt className="text-xs font-semibold tracking-[0.18em] text-gray-500 uppercase mb-1">
                Support
              </dt>
              <dd className="text-base text-gray-900">care@pureflow.one</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.18em] text-gray-500 uppercase mb-1">
                Press
              </dt>
              <dd className="text-base text-gray-900">press@pureflow.one</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.18em] text-gray-500 uppercase mb-1">
                Studio
              </dt>
              <dd className="text-base text-gray-900">
                108 Mission Street, San Francisco
              </dd>
            </div>
          </dl>
        </section>

        <section>
          {submitted ? (
            <div className="border border-gray-200 rounded-2xl p-8 sm:p-10">
              <span className="w-2 h-2 rounded-full bg-green-400 inline-block mb-4"></span>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Thanks — message received.</h2>
              <p className="text-gray-600 text-sm leading-relaxed font-light">
                Someone on the team will reply from a human inbox shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-semibold tracking-[0.18em] text-gray-500 uppercase mb-2"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold tracking-[0.18em] text-gray-500 uppercase mb-2"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 transition-colors"
                  placeholder="you@domain.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold tracking-[0.18em] text-gray-500 uppercase mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 transition-colors resize-none"
                  placeholder="Tell us what you need."
                />
              </div>
              <button
                type="submit"
                className="bg-gray-900 text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-gray-700 transition-colors flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span>
                Send message
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
