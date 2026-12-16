const GITHUB_SEARCH = 'https://api.github.com/search/repositories'

export function mapGithubRepository(repo) {
  const fullName = String(repo?.full_name || '')
  const [owner = '', name = ''] = fullName.split('/')
  return {
    fullName,
    owner,
    name,
    url: String(repo?.html_url || ''),
    description: String(repo?.description || '').trim(),
    stars: Number(repo?.stargazers_count) || 0,
    language: String(repo?.language || ''),
    createdAt: repo?.created_at || null,
    updatedAt: repo?.updated_at || null,
  }
}

export function buildGithubRanking(repos, now = new Date()) {
  const formatStars = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 })
  const since = new Date(now.getTime() - 30 * 86400000).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  })
  const rankings = repos.slice(0, 20).map((repo, index) => ({
    rank: index + 1,
    owner: repo.owner,
    repo: repo.name,
    stars: formatStars.format(repo.stars),
    weeklyGrowth: null,
    language: repo.language || 'AI',
    description: repo.description,
    url: repo.url,
  }))
  return {
    dynamic: true,
    period: `New AI repositories created since ${since}`,
    top3: rankings.slice(0, 3),
    rankings,
    lastUpdated: now.toISOString(),
  }
}

export async function fetchTrendingAiRepos({ limit = 20, days = 30 } = {}) {
  const since = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10)
  const params = new URLSearchParams({
    q: `topic:artificial-intelligence created:>${since} fork:false`,
    sort: 'stars',
    order: 'desc',
    per_page: String(Math.min(Math.max(limit, 1), 50)),
  })
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'AIWatcher/1.0',
    'X-GitHub-Api-Version': '2022-11-28',
  }
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

  try {
    const res = await fetch(`${GITHUB_SEARCH}?${params}`, {
      headers,
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return []
    const data = await res.json()
    return (data.items || []).map(mapGithubRepository).filter(repo => repo.fullName && repo.url)
  } catch {
    return []
  }
}
