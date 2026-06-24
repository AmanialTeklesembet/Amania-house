import { FiCode, FiCpu, FiDatabase, FiGlobe, FiLock, FiSmartphone } from 'react-icons/fi';
import Section from './Section';
import { interests, profile } from '../config/profile';

const icons = [FiCode, FiGlobe, FiSmartphone, FiDatabase, FiLock, FiCpu];

export default function About() {
  return (
    <Section id="about" eyebrow="About Me" title={profile.name}>
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-panel p-6">
          <p className="text-lg leading-8 text-slate-300">{profile.background}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {interests.map((interest, index) => {
            const Icon = icons[index];
            return (
              <div key={interest} className="compact-card">
                <Icon className="text-2xl text-cyan-300" />
                <span>{interest}</span>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
