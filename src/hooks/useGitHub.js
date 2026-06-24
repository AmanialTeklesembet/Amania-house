import { useEffect, useMemo, useState } from 'react';

const fallbackRepos = [
  {
    id: 1,
    name: 'lisa-cafe-ordering-system',
    description: 'Full-stack web ordering and management system for Lisa Cafe.',
    html_url: 'https://github.com',
    homepage: '',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['react', 'spring-boot', 'postgresql'],
  },
  {
    id: 2,
    name: 'mobile-application-project',
    description: 'Mobile app coursework project focused on practical user workflows.',
    html_url: 'https://github.com',
    homepage: '',
    language: 'Java',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['mobile', 'java'],
  },
  {
    id: 3,
    name: 'database-bi-project',
    description: 'Database and business intelligence project using SQL concepts.',
    html_url: 'https://github.com',
    homepage: '',
    language: 'SQL',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['sql', 'business-intelligence'],
  },
];

export function useGitHub(username) {
  const [repos, setRepos] = useState([]);
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (!username || username === 'YOUR_GITHUB_USERNAME') {
      setRepos(fallbackRepos);
      setStatus('fallback');
      return;
    }

    const controller = new AbortController();

    async function loadGitHub() {
      setStatus('loading');

      try {
        const [userResponse, repoResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=12&type=owner`,
            { signal: controller.signal },
          ),
        ]);

        if (!userResponse.ok || !repoResponse.ok) {
          throw new Error('GitHub API request failed');
        }

        const [userData, repoData] = await Promise.all([
          userResponse.json(),
          repoResponse.json(),
        ]);

        setUser(userData);
        setRepos(repoData.filter((repo) => !repo.fork));
        setStatus('ready');
      } catch (error) {
        if (error.name !== 'AbortError') {
          setRepos(fallbackRepos);
          setStatus('fallback');
        }
      }
    }

    loadGitHub();

    return () => controller.abort();
  }, [username]);

  const stats = useMemo(() => {
    const languages = repos.reduce((acc, repo) => {
      if (repo.language) {
        acc[repo.language] = (acc[repo.language] || 0) + 1;
      }
      return acc;
    }, {});

    const technologies = repos
      .flatMap((repo) => repo.topics || [])
      .reduce((acc, topic) => {
        acc[topic] = (acc[topic] || 0) + 1;
        return acc;
      }, {});

    return {
      totalRepos: user?.public_repos || repos.length,
      totalStars: repos.reduce((sum, repo) => sum + repo.stargazers_count, 0),
      totalForks: repos.reduce((sum, repo) => sum + repo.forks_count, 0),
      languages: Object.entries(languages).sort((a, b) => b[1] - a[1]),
      technologies: Object.entries(technologies).sort((a, b) => b[1] - a[1]),
    };
  }, [repos, user]);

  return { repos, user, stats, status };
}
