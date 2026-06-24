import { motion } from 'framer-motion';
import { FiArrowRight, FiGithub, FiMail } from 'react-icons/fi';
import { profile } from '../config/profile';

export default function Hero({ githubUser }) {
  const avatar = githubUser?.avatar_url;

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-24">
      <div className="absolute inset-0 bg-aurora" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] opacity-35" />

      <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-12 px-5 pb-20 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
            {profile.role}
          </p>
          <h1 className="max-w-4xl text-4xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            {profile.summary}
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#projects" className="primary-button">
              View Projects <FiArrowRight />
            </a>
            <a
              href={`https://github.com/${profile.githubUsername}`}
              target="_blank"
              rel="noreferrer"
              className="secondary-button"
            >
              <FiGithub /> GitHub Profile
            </a>
            <a href="#contact" className="secondary-button">
              <FiMail /> Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-md"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
        >
          <div className="glass-panel p-5 shadow-glow">
            <div className="aspect-square overflow-hidden rounded-lg border border-white/15 bg-slate-900">
              {avatar ? (
                <img
                  src={avatar}
                  alt={profile.name}
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-500 via-blue-600 to-violet-700 text-7xl font-black text-white">
                  AZT
                </div>
              )}
            </div>
            <div className="mt-5">
              <p className="text-xl font-bold text-white">{profile.name}</p>
              <p className="mt-1 text-sm text-slate-300">{profile.role}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
