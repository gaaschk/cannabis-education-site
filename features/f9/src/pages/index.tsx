import DisclaimerBanner from '../components/DisclaimerBanner';

export default function HomePage() {
  return (
    <div className='min-h-screen bg-background text-slate-900'>
      <a
        href='#main'
        className='sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:shadow focus:ring-2 focus:ring-slate-900'
      >
        Skip to main content
      </a>

      <header className='border-b border-slate-200 bg-surface'>
        <div className='mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 px-4 py-4'>
          <a
            href='/'
            className='rounded-md text-lg font-semibold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900'
          >
            Cannabis Education
          </a>
          <nav aria-label='Primary'>
            <ul className='flex items-center gap-1'>
              <li>
                <a
                  href='/strains'
                  className='rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900'
                >
                  Strain library
                </a>
              </li>
              <li>
                <a
                  href='/education'
                  className='rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900'
                >
                  Education
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id='main' className='mx-auto max-w-3xl space-y-10 px-4 py-8'>
        <DisclaimerBanner />

        <section aria-labelledby='hero-heading' className='space-y-4'>
          <h1 id='hero-heading' className='text-3xl font-semibold tracking-tight sm:text-4xl'>
            Cannabis, explained plainly.
          </h1>
          <p className='text-lg leading-relaxed text-slate-700'>
            An educational guide to cannabis strains and basics for curious adults — what is known,
            what is only reported, and what is not settled. Not a shop. Not medical advice.
          </p>
          <ul className='flex flex-col gap-3 sm:flex-row'>
            <li className='flex-1'>
              <a
                href='/strains'
                className='block rounded-lg bg-primary px-4 py-3 text-center text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900'
              >
                Browse the strain library
              </a>
            </li>
            <li className='flex-1'>
              <a
                href='/education'
                className='block rounded-lg border border-slate-300 bg-surface px-4 py-3 text-center text-sm font-medium text-slate-900 shadow-sm transition-colors hover:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900'
              >
                Learn the basics
              </a>
            </li>
          </ul>
        </section>

        <section aria-labelledby='featured-heading' className='space-y-4'>
          <h2 id='featured-heading' className='text-xl font-semibold tracking-tight'>
            Start here
          </h2>
          <dl className='grid gap-3 sm:grid-cols-2'>
            <div className='rounded-lg border bg-surface p-4'>
              <dt className='text-base font-medium'>Strain library</dt>
              <dd className='mt-1 text-sm leading-relaxed text-slate-600'>
                Browse strains by type, effect, cannabinoid level and flavour. Effect tags are
                commonly reported by users, not measured.
              </dd>
              <a
                href='/strains'
                className='mt-3 inline-block rounded text-sm font-medium text-primary hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900'
              >
                Open the library →
              </a>
            </div>
            <div className='rounded-lg border bg-surface p-4'>
              <dt className='text-base font-medium'>Education</dt>
              <dd className='mt-1 text-sm leading-relaxed text-slate-600'>
                Basics, terpene and flavour, misconceptions, legality and harm reduction.
              </dd>
              <a
                href='/education'
                className='mt-3 inline-block rounded text-sm font-medium text-primary hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900'
              >
                Open the guide →
              </a>
            </div>
          </dl>
          <p className='text-sm leading-relaxed text-muted'>
            Botanical labels such as indica, sativa and hybrid are common shorthand, not a
            regulated classification. They do not reliably predict a cultivar's chemistry or effects.
          </p>
        </section>
      </main>

      <footer className='border-t border-slate-200 bg-surface'>
        <div className='mx-auto max-w-3xl px-4 py-6 text-sm leading-relaxed text-slate-600'>
          <p>
            This site is for general education only and is not medical advice. Cannabinoid ranges,
            terpene notes and effect tags are reported, approximate and variable; legal rules vary
            by jurisdiction. Verify with qualified professionals and local law before acting.
          </p>
          <nav aria-label='Footer' className='mt-3 flex gap-4'>
            <a
              href='/strains'
              className='rounded underline hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900'
            >
              Strain library
            </a>
            <a
              href='/education'
              className='rounded underline hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900'
            >
              Education
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
