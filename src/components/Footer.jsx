import { profile } from '../config/profile';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-sm text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <p>Copyright © {profile.name}</p>
        <a href="#home" className="font-medium text-cyan-300">
          Back to top
        </a>
      </div>
    </footer>
  );
}
