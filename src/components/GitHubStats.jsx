import { FiCode, FiGitBranch, FiGithub, FiStar } from 'react-icons/fi';
import Section from './Section';

export default function GitHubStats({ stats }) {
  const statCards = [
    ['Total repositories', stats.totalRepos, FiGithub],
    ['Stars', stats.totalStars, FiStar],
    ['Forks', stats.totalForks, FiGitBranch],
    ['Languages', stats.languages.length, FiCode],
  ];

  return (
    <Section id="stats" eyebrow="GitHub Statistics" title="Open source activity">
      <div className="grid gap-5 md:grid-cols-4">
        {statCards.map(([label, value, Icon]) => (
          <div key={label} className="glass-panel p-5">
            <Icon className="text-2xl text-cyan-300" />
            <p className="mt-4 text-3xl font-black text-white">{value}</p>
            <p className="mt-1 text-sm text-slate-400">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <div className="glass-panel p-6">
          <h3 className="text-lg font-bold text-white">Programming languages</h3>
          <div className="mt-5 grid gap-3">
            {stats.languages.slice(0, 6).map(([language, count]) => (
              <Bar key={language} label={language} value={count} max={stats.languages[0]?.[1] || 1} />
            ))}
          </div>
        </div>
        <div className="glass-panel p-6">
          <h3 className="text-lg font-bold text-white">Most used technologies</h3>
          <div className="mt-5 flex flex-wrap gap-3">
            {stats.technologies.slice(0, 12).map(([technology, count]) => (
              <span key={technology} className="tech-pill">
                {technology} {count > 1 ? count : ''}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

function Bar({ label, value, max }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <span className="font-medium text-slate-200">{label}</span>
        <span className="text-slate-400">{value}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400"
          style={{ width: `${Math.max((value / max) * 100, 12)}%` }}
        />
      </div>
    </div>
  );
}
