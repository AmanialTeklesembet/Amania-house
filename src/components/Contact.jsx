import { FiGithub, FiLinkedin, FiMail, FiSend } from 'react-icons/fi';
import Section from './Section';
import { profile } from '../config/profile';

export default function Contact() {
  const contacts = [
    ['E-mail', profile.email, `mailto:${profile.email}`, FiMail],
    ['GitHub', profile.githubUsername, `https://github.com/${profile.githubUsername}`, FiGithub],
    ['LinkedIn', 'Connect on LinkedIn', profile.linkedInUrl, FiLinkedin],
  ];

  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something useful">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="glass-panel p-7">
          <h3 className="text-3xl font-bold text-white">Open to collaboration</h3>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Interested in software development, web applications, mobile applications,
            databases, cybersecurity, and AI-driven solutions.
          </p>
          <a href={`mailto:${profile.email}`} className="primary-button mt-8 w-fit">
            <FiSend /> Let's Work Together
          </a>
        </div>
        <div className="grid gap-4">
          {contacts.map(([label, value, href, Icon]) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer' : undefined}
              className="compact-card"
            >
              <Icon className="text-2xl text-cyan-300" />
              <span>
                <span className="block text-sm text-slate-400">{label}</span>
                <span className="block font-semibold text-white">{value}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}
