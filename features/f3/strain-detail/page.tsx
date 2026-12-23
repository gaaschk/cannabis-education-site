import { useEffect, useState } from 'react';
import { Disclaimer } from './disclaimer';

type Strain = {
  slug: string;
  name: string;
  type: string;
  effects: string[];
  terpenes?: string[];
  flavours?: string[];
  summary: string;
};

type StrainsData = Strain[];

export function StrainDetailPage({ params }: { params: { slug: string } }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [strain, setStrain] = useState<Strain | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/data/strains.json');
        if (!res.ok) throw new Error('Network error');
        const data: StrainsData = await res.json();
        const found = data.find((s) => s.slug === params.slug);
        if (!found) {
          setError('Strain not found');
          setLoading(false);
          return;
        }
        setStrain(found);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [params.slug]);

  if (loading) return (
    <p>Loading strain details&amp;amp;hellip;</p>
    <Disclaimer />
  );
  if (error) return (
    <p className='error'>Error: {error}</p>
    <Disclaimer />
  );
  if (!strain) return (
    <p>Strain not found.</p>
    <Disclaimer />
  );

  return (
    <article className='strain-detail'>
      <h1>{strain.name}</h1>
      <p>Type: {strain.type}</p>
      <p>Effects: {strain.effects?.join(', ') || 'Not specified'}</p>
      <p>Terpenes: {strain.terpenes?.join(', ') || 'Not specified'}</p>
      <p>Flavours: {strain.flavours?.join(', ') || 'Not specified'}</p>
      <p>{strain.summary}</p>
      <Disclaimer />
    </article>
  );
}