import { type ReactNode } from 'react';

interface SearchAndFilterProps {
  strains: readonly {
    slug: string;
    name: string;
    type: string;
    effects: string[];
    thc_range: { min: number | null; max: number | null };
    cbd_range: { min: number | null; max: number | null };
    terpenes: string[];
    flavours: string[];
    description: string;
  }[]>;
  onFilter: (filtered: typeof strains) => void;
  onSearch: (query: string) => void;
}

const TypeChip = ({ type, selected, onSelect }: { type: string; selected: boolean; onSelect: () => void }) => {
  return (
    <button
      type='button'
      className='rounded-md border px-3 py-1.5 text-sm font-medium transition-colors'
      style={{ background: selected ? 'var(--primary)' : 'transparent', color: selected ? 'white' : 'var(--muted)' } }
      onClick={onSelect}
    >
      {type}
    </button>
  );
};

const EffectChip = ({ effect, selected, onSelect }: { effect: string; selected: boolean; onSelect: () => void }) => {
  return (
    <button
      type='button'
      className='rounded-md border px-3 py-1 text-xs font-medium transition-colors'
      style={{ background: selected ? 'var(--primary)' : 'transparent', color: selected ? 'white' : 'var(--muted)' } }
      onClick={onSelect}
    >
      {effect}
    </button>
  );
};

const FlavourChip = ({ flavour, selected, onSelect }: { flavour: string; selected: boolean; onSelect: () => void }) => {
  return (
    <button
      type='button'
      className='rounded-md border px-3 py-1 text-xs font-medium transition-colors'
      style={{ background: selected ? 'var(--primary)' : 'transparent', color: selected ? 'white' : 'var(--muted)' } }
      onClick={onSelect}
    >
      {flavour}
    </button>
  );
};

export default function SearchAndFilter({ strains, onFilter, onSearch }: SearchAndFilterProps) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedTypes, setSelectedTypes] = React.useState<Set<string>>(new Set());
  const [selectedEffects, setSelectedEffects] = React.useState<Set<string>>(new Set());
  const [selectedFlavours, setSelectedFlavours] = React.useState<Set<string>>(new Set());

  const filtered = strains.filter((strain) => {
    const matchesSearch = strain.name.toLowerCase().includes(searchQuery.toLowerCase()) || strain.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedTypes.size === 0 || selectedTypes.has(strain.type);
    const matchesEffect = selectedEffects.size === 0 || strain.effects.some((e) => selectedEffects.has(e));
    const matchesFlavour = selectedFlavours.size === 0 || strain.flavours.some((f) => selectedFlavours.has(f));
    return matchesSearch && matchesType && matchesEffect && matchesFlavour;
  });

  onFilter(filtered);
  onSearch(searchQuery);

  if (filtered.length === 0) {
    return (
      <div className='space-y-4' aria-label='No results found'>
        <p className='text-center text-muted-foreground'>No strains match your criteria.</p>
        <p className='text-sm text-muted-foreground'>Try adjusting your search or filter selections.</p>
      </div>
    );
  }

  return (
    <div className='space-y-4'>
      {/* Search input */}
      <div>
        <label htmlFor='search-input' className='sr-only'>Search strains</label>
        <input
          id='search-input'
          type='text'
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder='Search by name or effect...'
          className='rounded-md border border-slate-300 px-3 py-2 focus:border-primary focus:outline-none w-full'
          aria-label='Search strains'
        />
      </div>

      {/* Filter chips */}
      <div className='grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4' aria-label='Filter by type, effect, and flavour'>
        {/* Type chips */}
        <div>
          <label className='sr-only'>Filter by type</label>
          <div className='flex flex-wrap gap-1'>
            <TypeChip type='indica' selected={selectedTypes.has('indica')} onSelect={() => setSelectedTypes((prev) => new Set(prev.has('indica') ? undefined : 'indica'))} />
            <TypeChip type='sativa' selected={selectedTypes.has('sativa')} onSelect={() => setSelectedTypes((prev) => new Set(prev.has('sativa') ? undefined : 'sativa'))} />
            <TypeChip type='hybrid' selected={selectedTypes.has('hybrid')} onSelect={() => setSelectedTypes((prev) => new Set(prev.has('hybrid') ? undefined : 'hybrid'))} />
          </div>
        </div>

        {/* Effect chips */}
        <div>
          <label className='sr-only'>Filter by effect</label>
          <div className='flex flex-wrap gap-1'>
            {strain.effects.forEach((effect) => {
              const uniqueEffects = [...new Set(strains.map((s) => s.effects).flat())];
              if (uniqueEffects.includes(effect)) {
                <EffectChip
                  key={effect}
                  effect={effect}
                  selected={selectedEffects.has(effect)}
                  onSelect={() => setSelectedEffects((prev) => new Set(prev.has(effect) ? undefined : effect))}
                />
              }
            })}n          </div>
        </div>

        {/* Flavour chips */}
        <div>
          <label className='sr-only'>Filter by flavour</label>
          <div className='flex flex-wrap gap-1'>
            {strain.flavours.forEach((flavour) => {
              const uniqueFlavours = [...new Set(strains.map((s) => s.flavours).flat())];
              if (uniqueFlavours.includes(flavour)) {
                <FlavourChip
                  key={flavour}
                  flavour={flavour}
                  selected={selectedFlavours.has(flavour)}
                  onSelect={() => setSelectedFlavours((prev) => new Set(prev.has(flavour) ? undefined : flavour))}
                />
              }
            })}n          </div>
        </div>
      </div>
    </div>
  );
}
