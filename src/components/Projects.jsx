import { FiExternalLink, FiGitBranch, FiGithub, FiStar } from 'react-icons/fi';
import Section from './Section';

export default function Projects({ repos, status }) {
  return (
    <Section id="projects" eyebrow="Projects" title="GitHub repositories">
      <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-slate-400">
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
          {status === 'loading' ? 'Loading GitHub projects' : 'Automatically synced from GitHub API'}
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {repos.map((repo) => (
          <article key={repo.id} className="glass-panel flex min-h-[260px] flex-col p-5">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-bold text-white">{repo.name}</h3>
              <a
                aria-label={`${repo.name} on GitHub`}
                href={repo.html_url}
                className="icon-button shrink-0"
                target="_blank"
                rel="noreferrer"
              >
                <FiGithub />
              </a>
            </div>
            <p className="mt-4 flex-1 text-sm leading-6 text-slate-300">
              {repo.description || 'Repository details and source code available on GitHub.'}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {repo.language && <span className="tech-pill">{repo.language}</span>}
              {(repo.topics || []).slice(0, 3).map((topic) => (
                <span key={topic} className="tech-pill">
                  {topic}
                </span>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm text-slate-400">
              <div className="flex gap-4">
                <span className="inline-flex items-center gap-1">
                  <FiStar /> {repo.stargazers_count}
                </span>
                <span className="inline-flex items-center gap-1">
                  <FiGitBranch /> {repo.forks_count}
                </span>
              </div>
              {repo.homepage && (
                <a href={repo.homepage} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-cyan-300">
                  Demo <FiExternalLink />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
