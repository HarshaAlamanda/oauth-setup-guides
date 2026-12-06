import { guideToMarkdown } from '@/lib/share';
import type { OAuthGuide } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return new Response('Invalid guide slug.', { status: 400 });
  }

  const format = new URL(request.url).searchParams.get('format');
  if (format !== 'md' && format !== 'json') {
    return new Response('Choose format=md or format=json.', { status: 400 });
  }

  const apiBase = (process.env.NEXT_PUBLIC_API_URL || process.env.API_PROXY_TARGET || 'http://127.0.0.1:8000').replace(/\/$/, '');
  let guide: OAuthGuide;
  try {
    const response = await fetch(`${apiBase}/api/guides/${encodeURIComponent(slug)}`, { cache: 'no-store' });
    if (!response.ok) return new Response('This guide is no longer available for download.', { status: response.status });
    guide = await response.json() as OAuthGuide;
  } catch {
    return new Response('The guide service is unavailable. You can still copy the export from the guide page.', { status: 503 });
  }

  const isMarkdown = format === 'md';
  const filename = `${slug}-oauth-guide.${format}`;
  const body = isMarkdown ? guideToMarkdown(guide) : `${JSON.stringify(guide, null, 2)}\n`;
  return new Response(body, {
    headers: {
      'Content-Type': isMarkdown ? 'text/markdown; charset=utf-8' : 'application/json; charset=utf-8',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
