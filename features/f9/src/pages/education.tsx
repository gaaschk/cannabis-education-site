import React from 'react';
import DisclaimerBanner from '../components/DisclaimerBanner';
import educationData from '../content/education-data.json';

interface EducationSection {
  title?: string;
  content?: string;
}

interface EducationContent {
  sections?: EducationSection[];
  topics?: string[];
  disclaimer?: string;
}

const education = educationData as EducationContent;
const sections = Array.isArray(education.sections)
  ? education.sections.filter((section) => section != null && !!(section.title || section.content))
  : [];
const topics = Array.isArray(education.topics)
  ? education.topics.filter((topic) => typeof topic === 'string' && topic.trim().length > 0)
  : [];
const providedDisclaimer =
  typeof education.disclaimer === 'string' && education.disclaimer.trim().length > 0
    ? education.disclaimer
    : undefined;

function paragraphsFrom(content: string | undefined): string[] {
  if (!content) return [];
  return content
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

function topicLabel(id: string): string {
  return id
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default function EducationPage() {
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
                  aria-current='page'
                  className='rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-900 focus:outline-none focus-visible:ring-2'
                >
                  Education
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id='main' className='mx-auto max-w-3xl space-y-10 px-4 py-8'>
        <DisclaimerBanner>{providedDisclaimer}</DisclaimerBanner>

        <section aria-labelledby='education-heading' className='space-y-4'>
          <h1 id='education-heading' className='text-3xl font-semibold tracking-tight sm:text-4xl'>
            Cannabis, explained plainly.
          </h1>
          <p className='text-lg leading-relaxed text-slate-700'>
            An educational guide for curious adults — cannabis basics, how terpenes relate to
            flavour and effect, common misconceptions, and the age, legality and harm-reduction
            context.
          </p>
          <p className='text-sm leading-relaxed text-muted'>
            General education only. This site is not medical advice, does not sell or dispense
            cannabis, and does not recommend any cultivar for any condition. Botanical labels such
            as indica, sativa and hybrid are common shorthand, not a regulated classification.
          </p>
        </section>

        {topics.length > 0 && (
          <section aria-labelledby='topics-heading' className='space-y-3'>
            <h2 id='topics-heading' className='text-xl font-semibold tracking-tight'>
              What this guide covers
            </h2>
            <p className='text-sm text-slate-600'>
              Each topic states what is known, what is only reported, and what remains unsettled.
            </p>
            <ul aria-label='Topics covered' className='flex flex-wrap gap-2'>
              {topics.map((topic) => (
                <li
                  key={topic}
                  className='inline-flex items-center rounded-full border border-slate-200 bg-surface px-3 py-1 text-sm text-slate-700'
                >
                  {topicLabel(topic)}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby='sections-heading' className='space-y-4'>
          <h2 id='sections-heading' className='text-xl font-semibold tracking-tight'>
            Topics in depth
          </h2>
          {sections.length === 0 ? (
            <div
              role='status'
              className='rounded-lg border border-dashed border-slate-300 bg-surface p-6 text-center'
            >
              <p className='text-base font-medium text-slate-700'>
                No education sections have been published yet.
              </p>
              <p className='mt-1 text-sm text-muted'>
                Check back later — content arrives as it is sourced.
              </p>
            </div>
          ) : (
            <ol className='grid gap-5 sm:grid-cols-2'>
              {sections.map((section, index) => {
                const paragraphs = paragraphsFrom(section?.content);
                const title = section?.title?.trim();
                return (
                  <li
                    key={(title ?? 'section') + '-' + index}
                    className='flex flex-col rounded-lg border bg-surface p-5'
                  >
                    <h3 className='text-lg font-semibold tracking-tight text-slate-900'>
                      {title || 'Section ' + (index + 1)}
                    </h3>
                    {paragraphs.length === 0 ? (
                      <p className='mt-3 text-sm text-muted'>Content pending source.</p>
                    ) : (
                      paragraphs.map((paragraph, pIndex) => (
                        <p key={pIndex} className='mt-3 text-base leading-relaxed text-slate-600'>
                          {paragraph}
                        </p>
                      ))
                    )}
                  </li>
                );
              })}
            </ol>
          )}
        </section>

        <section
          aria-labelledby='verify-heading'
          className='rounded-lg border border-slate-200 bg-surface p-5 text-sm leading-relaxed text-slate-700'
        >
          <h2 id='verify-heading' className='text-base font-semibold text-slate-900'>
            Read before acting
          </h2>
          <p className='mt-2'>
            This guide is general background. It is not medical advice and does not diagnose, treat
            or recommend; it does not sell, dispense or diagnose anything. Cannabinoid ranges, terpene relationships and reported
            effects vary by cultivar, grow conditions and lab method — and legal rules vary by
            jurisdiction. Verify with qualified professionals and local law before acting.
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
