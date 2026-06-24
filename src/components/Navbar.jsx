import { useState } from 'react';
import { FiGithub, FiMenu, FiX } from 'react-icons/fi';
import { profile } from '../config/profile';

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Stats', '#stats'],
  ['Contact', '#contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-midnight/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <a href="#home" className="text-sm font-bold uppercase tracking-[0.2em] text-white">
          AZT
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="nav-link">
              {label}
            </a>
          ))}
          <a
            aria-label="GitHub profile"
            href={`https://github.com/${profile.githubUsername}`}
            className="icon-button"
            target="_blank"
            rel="noreferrer"
          >
            <FiGithub />
          </a>
        </div>

        <button
          aria-label="Toggle navigation"
          className="icon-button md:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-midnight/95 px-5 py-4 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-3">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-md px-2 py-2 text-sm font-medium text-slate-200"
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
