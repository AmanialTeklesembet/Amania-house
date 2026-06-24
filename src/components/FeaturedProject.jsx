import { FiExternalLink } from 'react-icons/fi';
import { SiPostgresql, SiReact, SiSpringboot } from 'react-icons/si';
import Section from './Section';

const tech = [
  ['React', SiReact],
  ['Spring Boot', SiSpringboot],
  ['PostgreSQL', SiPostgresql],
];

export default function FeaturedProject() {
  return (
    <Section id="featured" eyebrow="Featured Project" title="Web-Based Ordering System for Lisa Cafe">
      <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-panel p-7">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-violet-300">
            Bachelor Thesis
          </p>
          <h3 className="mt-4 text-3xl font-bold text-white">
            Restaurant ordering and management platform
          </h3>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            A full-stack web application for restaurant ordering and management developed
            as a bachelor project.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {tech.map(([name, Icon]) => (
              <span key={name} className="tech-pill">
                <Icon /> {name}
              </span>
            ))}
          </div>
        </div>
        <div className="relative overflow-hidden rounded-lg border border-white/10 bg-slate-950 p-5">
          <div className="rounded-md border border-cyan-400/20 bg-gradient-to-br from-slate-900 via-blue-950 to-violet-950 p-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-300" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <FiExternalLink className="text-slate-400" />
            </div>
            <div className="grid gap-3">
              <div className="h-12 rounded-md bg-white/10" />
              <div className="grid grid-cols-3 gap-3">
                <div className="h-24 rounded-md bg-cyan-400/20" />
                <div className="h-24 rounded-md bg-blue-400/20" />
                <div className="h-24 rounded-md bg-violet-400/20" />
              </div>
              <div className="h-28 rounded-md bg-white/[0.06]" />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
