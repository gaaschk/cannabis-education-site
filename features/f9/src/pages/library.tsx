import DisclaimerBanner from '../components/DisclaimerBanner';
import SearchAndFilter from '../components/SearchAndFilter';
import StrainCard from '../components/StrainCard';
import CompareTable from '../components/CompareTable';
import strainData from '../../content/strain-data.json';

export default function LibraryPage() {
  const [strains, setStrains] = React.useState(strainData.strain);
  const [comparison, setComparison] = React.useState<string[]>([]);

  const onFilter = (filtered: typeof strains) => {
    // Display filtered results; comparison state preserved separately
  };

  const onSearch = (query: string) => {
    // Search handled internally by SearchAndFilter
  };

  const canAdd = comparison.length < 3;

  const addToComparison = (slug: string) => {
    if (comparison.includes(slug)) {
      setComparison(comparison.filter((s) => s !== slug));
    } else if (canAdd) {
      setComparison([...comparison, slug]);
    }
  };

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
        </div>
      </header>

      <main id='main' className='mx-auto max-w-3xl space-y-10 px-4 py-8'>
        <DisclaimerBanner />

        <section aria-labelledby='library-heading' className='space-y-6'>
          <h1 id='library-heading' className='text-2xl font-semibold tracking-tight'>
            Strain library
          </h1>
          <p className='text-base leading-relaxed text-slate-600'>
            Browse strains by type, effect, cannabinoid level and flavour.
          </p>
          <SearchAndFilter
            strains={strains}
            onFilter={onFilter}
            onSearch={onSearch}
          />
          <CompareTable
            strains={comparison.length > 0
              ? comparison.map((slug) => ({
                  slug,
                  name: strains.find((s: any) => s.slug === slug)?.name ?? slug,
                }))
              : []}
            onRemove={(slug) => setComparison((prev) => prev.filter((s) => s !== slug))}
          />
          <section
            aria-labelledby='strain-grid-heading'
            className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
          >
            {strains.length > 0 ? (
              strains.map((strain) => (
                <StrainCard key={strain.slug} strain={strain} />
              ))
            ) : (
              <div
                aria-label='No results found'
                className='text-center py-12'
              >
                <p className='text-lg text-slate-500'>No strains match your criteria.</p>
                <p className='text-sm text-slate-400'>
                  Try adjusting your search or filter selections.
                </p>
              </div>
            )}
          </section>
        </section>
      </main>

      <footer className='border-t border-slate-200 bg-surface'>
        <div className='mx-auto max-w-3xl px-4 py-6 text-sm leading-relaxed text-slate-600'>
          <p>
            This site is for general education only and is not medical advice. Cannabinoid ranges,
            terpene notes and effect tags are reported, approximate and variable; legal rules vary
            by jurisdiction. Verify with qualified professionals and local law before acting.
          </p>
          <nav
            aria-label='Footer'
            className='mt-3 flex gap-4'
          >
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
