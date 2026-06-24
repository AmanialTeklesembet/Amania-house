import Section from './Section';
import { skills } from '../data/skills';

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Technical Skills" title="Tools for building reliable products">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        {skills.map((group) => (
          <div key={group.title} className="glass-panel p-5">
            <h3 className="text-lg font-bold text-white">{group.title}</h3>
            <div className="mt-5 grid gap-3">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.name} className="flex items-center gap-3 rounded-md bg-white/[0.04] p-3 text-slate-200">
                    <Icon className="text-xl text-cyan-300" />
                    <span className="text-sm font-medium">{item.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
