import fs from 'node:fs';
import path from 'node:path';

const WP_UPLOADS_RE = /^https?:\/\/rsvschools\.com\/(wp-content\/uploads\/.+)$/i;
const STAGING_DOMAIN_RE = /https?:\/\/sienna-nightingale-994985\.hostingersite\.com/gi;

const loggedMissing = new Set<string>();

/**
 * Rewrites legacy Hostinger staging URLs to https://rsvschools.com
 * and resolves WordPress upload URLs to local /wp-content/uploads/...
 * paths whenever a verified non-empty local file exists in public/.
 */
export function getLocalMediaUrl(originalUrl: string): string {
  if (!originalUrl) return '';

  const normalized = originalUrl.replace(STAGING_DOMAIN_RE, 'https://rsvschools.com');

  const match = normalized.match(WP_UPLOADS_RE);
  if (!match) {
    return normalized;
  }

  const rawPathWithQuery = match[1];
  const [rawRelPath, queryPart] = rawPathWithQuery.split('?');
  if (!rawRelPath || rawRelPath.includes('..')) {
    return normalized;
  }

  if (typeof window === 'undefined') {
    try {
      const decodedRel = decodeURIComponent(rawRelPath);
      const localAbs = path.join(process.cwd(), 'public', decodedRel);
      const publicRoot = path.resolve(process.cwd(), 'public', 'wp-content', 'uploads');
      const resolvedAbs = path.resolve(localAbs);

      if (
        resolvedAbs.startsWith(publicRoot) &&
        fs.existsSync(resolvedAbs) &&
        fs.statSync(resolvedAbs).size > 0
      ) {
        return `/${rawRelPath}${queryPart ? `?${queryPart}` : ''}`;
      }

      if (process.env.NODE_ENV === 'development' && !loggedMissing.has(decodedRel)) {
        loggedMissing.add(decodedRel);
        console.info(`[media-resolver] Local asset not found, using remote fallback: /${decodedRel}`);
      }
    } catch {
      // Safe fallback to normalized remote URL
    }
  }

  return normalized;
}
