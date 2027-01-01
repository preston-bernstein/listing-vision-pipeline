import type { RankedListing } from '../../../core/src/rank/rank.js';
import { formatPriceCents } from '../../../core/src/format.js';
import { useListings } from './listingsApi.js';

function ListingsTable({ listings }: { listings: RankedListing[] }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Rank</th>
          <th>Source</th>
          <th>Title</th>
          <th>Price</th>
          <th>Score</th>
          <th>Thumbnail</th>
        </tr>
      </thead>
      <tbody>
        {listings.map((listing) => (
          <tr key={listing.id}>
            <td>{listing.rank}</td>
            <td>{listing.source}</td>
            <td>{listing.title}</td>
            <td>{formatPriceCents(listing.priceCents)}</td>
            <td>{listing.score}</td>
            <td>
              <img
                src={`/api/images/${encodeURIComponent(listing.id)}`}
                alt={listing.title}
                width="60"
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function App() {
  const { listings, loading, error } = useListings();

  if (loading) {
    return <p>Loading listings...</p>;
  }

  if (error) {
    return <p role="alert">Error loading listings: {error}</p>;
  }

  return <ListingsTable listings={listings} />;
}
