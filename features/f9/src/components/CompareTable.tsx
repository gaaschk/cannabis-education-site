import { type ReactNode } from 'react';

interface CompareTableProps {
  strains: readonly { slug: string; name: string }[];
  onRemove: (slug: string) => void;
}

const Slot = ({ index }: { index: number }) => (
  <div
    className='relative flex-1 border-r-2 border-slate-200/50 flex items-center justify-center'
    aria-label={`Comparison slot ${index + 1}`}
  >
    <span className='text-slate-400 text-xs'>—</span>
  </div>
);

const StrainSlot = ({ strain, index, onRemove }: { strain: { slug: string; name: string }; index: number; onRemove: (slug: string) => void }) => (
  <div
    className='relative flex-1 border-r-2 border-slate-200/50 flex items-center justify-center p-2'
    aria-label={`Comparing ${strain.name}`}
  >
    <span className='text-sm font-medium text-slate-900'>{strain.name}</span>
    <button
      type='button'
      className='absolute top-1 right-1 rounded-full border-2 border-slate-300 bg-surface px-1.5 py-0.5 text-xs font-medium text-slate-600 hover:border-slate-400'
      onClick={() => onRemove(strain.slug)}
      aria-label='Remove from comparison'
    >
      ✕
    </button>
  </div>
);

export default function CompareTable({ strains, onRemove }: CompareTableProps) {
  const displayed = strains.slice(0, 3);
  const hasOverflow = strains.length > 3;

  return (
    <div
      className='space-y-4'
      aria-label='Strain comparison'
    >
      {displayed.map((strain, i) => (
        <StrainSlot key={strain.slug} strain={strain} index={i} onRemove={onRemove} />
      ))}
      {[...Array(3).keys()].slice(displayed.length).map((i) => (
        <Slot key={i} index={i} />
      ))}
      {hasOverflow && (
        <div
          className='alert alert-warning text-sm'
          role='status'
          aria-live='polite'
        >
          You can compare up to 3 strains at once. Remove one to add another.
        </div>
      )}
    </div>
  );
}
