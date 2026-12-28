import { readFile } from 'node:fs/promises';
import { selectOne } from 'css-select';
import type { AnyNode, Element } from 'domhandler';
import { textContent } from 'domutils';
import { parseDocument } from 'htmlparser2';
import { ReloopRawSchema, type ReloopRaw } from '../schema/raw.js';

/**
 * Reads and validates a Reloop listing HTML file against ReloopRawSchema.
 * Reloop listings are scraped from server-rendered HTML rather than JSON.
 */
export async function parseReloopListing(filePath: string): Promise<ReloopRaw> {
  const contents = await readFile(filePath, 'utf-8');
  const listing = selectOne<AnyNode, Element>('.listing', parseDocument(contents).children);
  const field = (selector: string): string => {
    const node = listing && selectOne<AnyNode, Element>(selector, listing.children);
    return node ? textContent(node).trim() : '';
  };

  const raw = {
    title: field('.listing-title'),
    price: field('.listing-price'),
    imageUrl: field('.listing-image'),
    sourceUrl: field('.listing-url'),
    postedAt: field('.listing-date'),
    description: field('.listing-description') || undefined,
  };

  return ReloopRawSchema.parse(raw);
}
