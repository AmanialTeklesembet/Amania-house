import { timeline } from '../config/profile';
import Section from './Section';

export default function Timeline() {
  return (
    <Section id="timeline" eyebrow="Timeline" title="A focused path into technology">
      <div className="relative mx-auto max-w-4xl">
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500 sm:left-1/2" />
        <div className="grid gap-6">
          {timeline.map((item, index) => (
            <div
              key={item}
              className={`relative grid gap-4 sm:grid-cols-2 ${
                index % 2 === 0 ? '' : 'sm:[&>div]:col-start-2'
              }`}
            >
              <span className="absolute left-2 top-5 h-4 w-4 rounded-full border-2 border-cyan-200 bg-cyan-500 sm:left-[calc(50%-0.5rem)]" />
              <div className="ml-10 rounded-lg border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:ml-0">
                <p className="text-sm font-semibold text-cyan-300">Step {index + 1}</p>
                <p className="mt-2 text-lg font-bold text-white">{item}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
