import { FiAward } from 'react-icons/fi';
import Section from './Section';
import { education } from '../config/profile';

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title={education.degree}>
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="glass-panel p-6">
          <FiAward className="mb-5 text-4xl text-cyan-300" />
          <h3 className="text-2xl font-bold text-white">{education.degree}</h3>
          <p className="mt-3 text-slate-300">{education.school}</p>
        </div>
        <div className="glass-panel p-6">
          <h3 className="text-lg font-bold text-white">Relevant Courses</h3>
          <div className="mt-5 grid gap-3">
            {education.courses.map((course) => (
              <div key={course} className="rounded-md border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-200">
                {course}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
