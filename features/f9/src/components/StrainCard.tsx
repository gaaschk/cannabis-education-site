import { type ReactNode } from 'react';

interface StrainCardProps {
  strain: {
    slug: string;
    name: string;
    type: string;
    effects: string[];
    thc_range: { min: number | null; max: number | null };
    cbd_range: { min: number | null; max: number | null };
    terpenes: string[];
    flavours: string[];
    description: string;
  };
}

const TypeBadge = ({ type }: { type: string }) => {
  const label = type.toLowerCase() as 'indica' | 'sativa' | 'hybrid';
  return (
    <span
      className='inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium'
      style={{ background: 'var(--sidebar-bg)', color: 'var(--primary)' }}
    >
      {label}
    </span>
  );
};

export default function StrainCard({ stain }: StrainCardProps) {
  return (
    <article
      className='group rounded-lg border bg-surface p-4 hover:shadow-sm transition-shadow duration-200'
      aria-label={`Strain: ${stain.name}`}
    >
      <header className='flex flex-col gap-2'
        aria-labelledby='strain-name'
      >
        <h3 id='strain-name' className='text-lg font-medium text-slate-900'>{stain.name}</h3>
        <div className='flex items-center gap-2'
          aria-label='Strain type'
        >
          <TypeBadge type={stain.type} />
        </div>
      </header>
      <section className='space-y-1 text-sm'
        aria-label='Strain details'
      >
        {/* Effect tags -- labelled as commonly reported */}
        {stain.effects.length > 0 ? (
          <div className='flex flex-wrap gap-1'
            aria-label='Effect tags'
          >
            {stain.effects.map((effect) => (
              <span
                key={effect}
                className='inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium'
                style={{ background: 'var(--muted-bg)', color: 'var(--muted)' }}
              >
                {effect} {asterisk}
              </span>
            ))}
          </div>
        ) : (
          <p className='text-muted-foreground'
            aria-label='No effect tags recorded'
          >
            No commonly reported effects recorded
          </p>
        )}
        {/* THC range */}
        {stain.thc_range.min !== null || stain.thc_range.max !== null ? (
          <div>
            <div className='flex items-baseline gap-1'
              aria-label='THC range'
            >
              <span className='text-slate-500'>{'THC:'}</span>
              {stain.thc_range.min !== null ? (
                <span className='font-medium'>{stain.thc_range.min}%</span>
              ) : (
                <span className='text-muted-foreground'>—</span>
              )}
              <span className='text-slate-500'>{'–'}</span>
              {stain.thc_range.max !== null ? (
                <span className='font-medium'>{stain.thc_range.max}%</span>
              ) : (
                <span className='text-muted-foreground'>—</span>
              )}
            </div>
            <span className='text-xs text-muted-foreground'
              aria-label='THC range note'
            >
              commonly reported range
            </span>
          </div>
        ) : (
          <p className='text-muted-foreground'
            aria-label='No THC data'
            >
              THC range pending source
            </p>
        )}
        {/* CBD range */}
        {stain.cbd_range.min !== null || stain.cbd_range.max !== null ? (
          <div>
            <div className='flex items-baseline gap-1'
              aria-label='CBD range'
            >
              <span className='text-slate-500'>{'CBD:'}</span>
              {stain.cbd_range.min !== null ? (
                <span className='font-medium'>{stain.cbd_range.min}%</span>
              ) : (
                <span className='text-muted-foreground'>—</span>
              )}
              <span className='text-slate-500'>{'–'}</span>
              {stain.cbd_range.max !== null ? (
                <span className='font-medium'>{stain.cbd_range.max}%</span>
              ) : (
                <span className='text-muted-foreground'>—</span>
              )}
            </div>
            <span className='text-xs text-muted-foreground'
              aria-label='CBD range note'
            >
              commonly reported range
            </span>
          </div>
        ) : (
          <p className='text-muted-foreground'
            aria-label='No CBD data'
            >
              CBD range pending source
            </p>
        )}
        {/* Terpenes */}
        {stain.terpenes.length > 0 ? (
          <div>
            <div className='flex items-center gap-2'
              aria-label='Terpenes'
            >
              <span className='text-slate-500'>{'Terpenes:'}</span>
              {stain.terpenes.map((t, i) => (
                <span
                  key={i}
                  className='inline-flex items-center rounded-full border px-1.5 py-0.5 text-xs'
                  style={{ background: 'var(--muted-bg)', color: 'var(--muted)' }}
                >
                  {t}
                </span>
              ))}
            </div>
            <span className='text-xs text-muted-foreground'
              aria-label='Terpene note'
            >
              aromatic compounds
            </span>
          </div>
        ) : (
          <p className='text-muted-foreground'
            aria-label='No terpene data'
            >
              Terpene data pending source
            </p>
        )}
        {/* Flavours */}
        {stain.flavours.length > 0 ? (
          <div>
            <div className='flex items-center gap-2'
              aria-label='Flavours'
            >
              <span className='text-slate-500'>{'Flavours:'}</span>
              {stain.flavours.map((f, i) => (
                <span
                  key={i}
                  className='inline-flex items-center rounded-full border px-1.5 py-0.5 text-xs'
                  style={{ background: 'var(--muted-bg)', color: 'var(--muted)' }}
                >
                  {f}
                </span>
              ))}
            </div>
            <span className='text-xs text-muted-foreground'
              aria-label='Flavour note'
            >
              sensory descriptions
            </span>
          </div>
        ) : (
          <p className='text-muted-foreground'
            aria-label='No flavour data'
            >
              Flavour notes pending source
            </p>
        )}
        {/* Description */}
        <p className='mt-3 text-slate-600 line-clamp-3'
          aria-label='Strain description'
        >
          {stain.description}
        </p>
      </section>
    </article>
  );
}

// Kept minimal: no extra hooks, no local state, no side effects.
// All content sourced from the `stain` prop; unsourced fields show [NEEDS SOURCE] in the data.