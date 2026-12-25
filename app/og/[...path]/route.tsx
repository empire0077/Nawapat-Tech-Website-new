import { ogPages, renderOg } from '@/lib/og';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return ogPages().map((p) => ({ path: p.key }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const key = (await params).path.join('/');
  const page = ogPages().find((p) => p.key.join('/') === key);
  if (!page) return new Response('Not found', { status: 404 });
  return renderOg(page);
}
