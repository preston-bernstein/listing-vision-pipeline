import { useEffect, useState } from 'react';
import type { RankedListing } from '../../../core/src/rank/rank.js';

interface ListingsResponse {
  listings: RankedListing[];
}

interface ListingsState {
  listings: RankedListing[];
  loading: boolean;
  error: string | null;
}

async function fetchListings(): Promise<RankedListing[]> {
  const response = await fetch('/api/listings');
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  const data = (await response.json()) as ListingsResponse;
  return data.listings;
}

export function useListings(): ListingsState {
  const [listings, setListings] = useState<RankedListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadListings() {
      setLoading(true);
      setError(null);
      try {
        const loaded = await fetchListings();
        if (!cancelled) {
          setListings(loaded);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load listings');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadListings();

    return () => {
      cancelled = true;
    };
  }, []);

  return { listings, loading, error };
}
