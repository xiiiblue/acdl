import { getSearchIndex } from '../data/handbook.mjs';

export function GET() {
  return new Response(JSON.stringify(getSearchIndex()), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
