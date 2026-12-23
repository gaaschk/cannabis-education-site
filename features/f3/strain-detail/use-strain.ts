import { Strain, StrainsData } from './types';

export function useStrain(slug: string) {
  const [strain, setStrain] = React.useState<Strain | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    async function fetchStrain() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/data/strains.json');
        if (!res.ok) throw new Error('Network error');
        const data: StrainsData = await res.json();
        const found = data.find((s) => s.slug === slug);
        if (!found) {
          setError('Strain not found');
          setStrain(null);
          return;
        }
        setStrain(found);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Unknown error');
        setStrain(null);
      } finally {
        setLoading(false);
      }
    }

    fetchStrain();
  }, [slug]);

  return { strain, loading, error };
}