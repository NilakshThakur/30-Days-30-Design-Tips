import { Outlet, Link } from 'react-router-dom';
import { Linkedin } from 'lucide-react';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b-2 border-[var(--color-retro-text)] bg-[var(--color-retro-bg)] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group cursor-pointer focus-ring rounded-md" aria-label="Go to homepage — Nilaksh Thakur, Creative Director">
            <div className="w-10 h-10 bg-[var(--color-retro-primary)] rounded-full border-2 border-[var(--color-retro-text)] flex items-center justify-center text-[var(--color-retro-bg)] font-bold text-xl group-hover:rotate-12 transition-transform" aria-hidden="true">
              N
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg leading-none uppercase">NILAKSH THAKUR</span>
              <span className="text-xs font-mono uppercase tracking-widest opacity-60">Creative Director</span>
            </div>
          </Link>

          <a
            href="https://www.linkedin.com/in/nilaksh119/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Nilaksh Thakur on LinkedIn"
            className="flex items-center gap-2 font-display font-bold text-sm md:text-base hover:text-[var(--color-retro-primary)] transition-colors cursor-pointer focus-ring rounded-md px-2 py-1"
          >
            Follow <Linkedin className="w-5 h-5" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main className="flex-1" role="main">
        <Outlet />
      </main>

      <footer className="border-t-2 border-[var(--color-retro-text)] bg-[var(--color-retro-text)] text-[var(--color-retro-bg)] py-8 mt-12" role="contentinfo">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-mono text-sm">
            &copy; {new Date().getFullYear()} All rights reserved.
          </div>
          <div className="font-display font-bold text-lg uppercase">
            by NILAKSH THAKUR
          </div>
        </div>
      </footer>
    </div>
  );
}
