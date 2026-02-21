import { Outlet, Link } from 'react-router-dom';
import { Linkedin } from 'lucide-react';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b-2 border-[var(--color-retro-text)] bg-[var(--color-retro-bg)] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-[var(--color-retro-primary)] rounded-full border-2 border-[var(--color-retro-text)] flex items-center justify-center text-[var(--color-retro-bg)] font-bold text-xl group-hover:rotate-12 transition-transform">
              N
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg leading-none uppercase">NILAKSH THAKUR</span>
              <span className="text-xs font-mono uppercase tracking-widest opacity-60">Creative Director</span>
            </div>
          </Link>
          
          <a 
            href="https://www.linkedin.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-display font-bold text-sm md:text-base hover:text-[var(--color-retro-primary)] transition-colors"
          >
            Follow <Linkedin className="w-5 h-5" />
          </a>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t-2 border-[var(--color-retro-text)] bg-[var(--color-retro-text)] text-[var(--color-retro-bg)] py-8 mt-12">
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
