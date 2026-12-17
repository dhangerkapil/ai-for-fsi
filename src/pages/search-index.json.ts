import { publishedResources, searchIndex } from '../lib/catalog';

export async function GET() {
  return Response.json(searchIndex(await publishedResources()));
}
