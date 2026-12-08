import { marked } from 'marked';
import DOMPurify from 'dompurify';

export interface GitHubFileEntry {
  name: string;
  path: string;
  download_url: string | null;
  html_url: string;
  type: 'file' | 'dir';
  size: number;
}

export interface ParsedArticle {
  title: string;
  date?: string;
  summary?: string;
  tags: string[];
  readingTimeMinutes: number;
  html: string;
  rawUrl: string;
  githubUrl: string;
  path: string;
}

interface RepoTarget {
  owner: string;
  repo: string;
  branch?: string;
  path?: string;
}

/**
 * Parse either "owner/repo" or a full GitHub URL into owner/repo/path.
 */
export function parseRepoInput(input: string, defaultBranch = 'main'): RepoTarget | null {
  const trimmed = input.trim().replace(/\/+$/, '');
  if (!trimmed) return null;

  const urlMatch = trimmed.match(
    /^https?:\/\/github\.com\/([^/]+)\/([^/]+)(?:\/tree\/([^/]+)(?:\/(.*))?)?$/i
  );
  if (urlMatch) {
    return {
      owner: urlMatch[1],
      repo: urlMatch[2].replace(/\.git$/, ''),
      branch: urlMatch[3] || defaultBranch,
      path: urlMatch[4] || '',
    };
  }

  const shortMatch = trimmed.match(/^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/);
  if (shortMatch) {
    return {
      owner: shortMatch[1],
      repo: shortMatch[2],
      branch: defaultBranch,
      path: '',
    };
  }

  return null;
}

/**
 * Extract simple YAML frontmatter and strip it from the markdown body.
 */
function parseFrontmatter(raw: string): {
  meta: Record<string, string>;
  body: string;
} {
  const match = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };

  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim().toLowerCase();
    const val = line
      .slice(colonIdx + 1)
      .trim()
      .replace(/^["']|["']$/g, '');
    if (key && val) meta[key] = val;
  }

  return { meta, body: match[2] };
}

function formatFilenameTitle(filename: string): string {
  return filename
    .replace(/\.mdx?$/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export async function fetchRepoMarkdownFiles(
  owner: string,
  repo: string,
  path = '',
  branch = 'main'
): Promise<GitHubFileEntry[]> {
  const cleanPath = path.replace(/^\/+|\/+$/g, '');
  const cacheKey = `gh_list:${owner}/${repo}:${branch}:${cleanPath}`;
  const cached = sessionStorage.getItem(cacheKey);
  if (cached) {
    return JSON.parse(cached) as GitHubFileEntry[];
  }

  const refQuery = branch ? `?ref=${encodeURIComponent(branch)}` : '';
  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(
    repo
  )}/contents/${cleanPath}${refQuery}`;

  const res = await fetch(apiUrl, {
    headers: { Accept: 'application/vnd.github+json' },
  });

  if (!res.ok) {
    if (res.status === 403) {
      throw new Error('GitHub API rate limit reached (60 req/hr for unauthenticated requests). Try again shortly.');
    }
    if (res.status === 404) {
      const errBody = (await res.json().catch(() => null)) as { message?: string } | null;
      if (errBody?.message?.toLowerCase().includes('empty')) {
        return [];
      }
      throw new Error(`Repository or path not found: ${owner}/${repo}${cleanPath ? '/' + cleanPath : ''}`);
    }
    throw new Error(`GitHub API error (${res.status})`);
  }

  const data = (await res.json()) as GitHubFileEntry[] | GitHubFileEntry;
  const entries = Array.isArray(data) ? data : [data];
  const mdFiles = entries.filter(
    (item) => item.type === 'file' && /\.md$/i.test(item.name) && item.download_url
  );

  sessionStorage.setItem(cacheKey, JSON.stringify(mdFiles));
  return mdFiles;
}

export async function fetchAndRenderMarkdown(entry: GitHubFileEntry): Promise<ParsedArticle> {
  if (!entry.download_url) {
    throw new Error(`No download URL for ${entry.path}`);
  }

  const cacheKey = `gh_md:${entry.download_url}`;
  let raw = sessionStorage.getItem(cacheKey);
  if (!raw) {
    const res = await fetch(entry.download_url);
    if (!res.ok) {
      throw new Error(`Failed to fetch markdown (${res.status})`);
    }
    raw = await res.text();
    sessionStorage.setItem(cacheKey, raw);
  }

  const { meta, body } = parseFrontmatter(raw);
  const headingMatch = body.match(/^#\s+(.+)$/m);
  const title = meta.title || (headingMatch ? headingMatch[1].trim() : formatFilenameTitle(entry.name));

  const words = body.trim().split(/\s+/).filter(Boolean).length;
  const readingTimeMinutes = Math.max(1, Math.round(words / 200));

  const tags = meta.tags
    ? meta.tags
        .replace(/^\[|\]$/g, '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  const renderedHtml = await marked.parse(body, { gfm: true, breaks: false });
  const safeHtml = DOMPurify.sanitize(renderedHtml);

  return {
    title,
    date: meta.date,
    summary: meta.description || meta.summary,
    tags,
    readingTimeMinutes,
    html: safeHtml,
    rawUrl: entry.download_url,
    githubUrl: entry.html_url,
    path: entry.path,
  };
}
