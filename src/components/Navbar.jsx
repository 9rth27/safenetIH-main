import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import { Copy } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const currentPath = location.pathname;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Detector', path: '/detector' },
    { name: 'Simulator', path: '/simulator' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className="w-full border-b border-slate-800/60 bg-[#050508]/80 backdrop-blur-md sticky top-0 z-50 px-8 py-4 flex items-center justify-between font-mono text-xs tracking-tight">
      <div className="flex items-center gap-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex gap-1">
            <div className="w-2.5 h-2.5 bg-termRed rounded-none" />
            <div className="w-2.5 h-2.5 bg-termYellow rounded-none" />
            <div className="w-2.5 h-2.5 bg-termGreen rounded-none" />
          </div>
          <span className="font-bold text-white text-base tracking-[0.2em] pl-1 font-pixel uppercase">
            SAFENET
          </span>
        </Link>
      </div>

      <div className="hidden md:flex justify-center flex-1">
        <div className="flex items-center gap-8 px-4 py-2 border border-slate-800/60 rounded-full bg-[#050510]/80 backdrop-blur-sm relative shadow-2xl">
          {navLinks.map((link) => {
            const isActive = currentPath === link.path;
            return (
              <div key={link.path} className="relative flex items-center">
                <Link
                  to={link.path}
                  className={cn(
                    'transition-all font-bold px-6 py-2 rounded-full text-sm',
                    isActive ? 'text-white bg-blue-500/10' : 'text-slate-400 hover:text-white'
                  )}
                >
                  {link.name}
                </Link>
                {isActive && (
                  <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 w-6 h-[4px] bg-blue-500 rounded-full shadow-[0_0_12px_rgba(59,130,246,0.9)]" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="hidden md:flex items-center justify-end gap-5">
        <div className="flex items-center gap-3">
          <span className="font-bold text-white text-base tracking-[0.2em] pr-2 font-pixel uppercase">
            SAFENET
          </span>
          <div className="flex gap-1">
            <div className="w-2.5 h-2.5 bg-termRed rounded-none" />
            <div className="w-2.5 h-2.5 bg-termYellow rounded-none" />
            <div className="w-2.5 h-2.5 bg-termGreen rounded-none" />
          </div>
        </div>
      </div>
    </nav>
  );
}
