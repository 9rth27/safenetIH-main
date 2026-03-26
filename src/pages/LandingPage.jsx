import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  Shield,
  ArrowRight,
  Terminal,
  ShieldAlert,
  Zap,
} from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="relative h-screen w-screen overflow-hidden flex flex-col pt-12">
      {/* Animated Cyber Grid Background */}
      <div
        className="absolute inset-0 bg-cyber-grid opacity-20 z-0"
        style={{
          maskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)',
        }}
      />

      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[128px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center px-6 h-full justify-center">
        {/* ═══════════════════════════════════════════════════════════
            SECTION 1 — HERO (ONLY VISIBLE SECTION)
        ═══════════════════════════════════════════════════════════ */}
        <div className="relative isolate w-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center py-4 font-mono">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative z-10 w-full flex flex-col items-center"
          >
            <h1 className="text-8xl md:text-9xl xl:text-[11rem] leading-none font-bold mb-8 text-white relative tracking-[0.2em]" style={{ fontFamily: '"DotGothic16", sans-serif' }}>
              <span
                style={{
                  textShadow: '6px 6px 0px rgba(255,255,255,0.1)',
                }}
              >
                SAFENET
              </span>
            </h1>

            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8 text-white leading-tight">
              Detect <span className="text-slate-500">Phishing</span>,<br />
              Stay <span className="text-slate-500">Secure</span>.
            </h2>

            <p className="text-sm md:text-base text-slate-400 max-w-2xl mb-8 font-mono leading-relaxed uppercase tracking-tighter">
              AI-powered phishing detection and interactive safety training platform. Empower your
              team to recognize and block sophisticated cyber threats before they compromise your
              data.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full max-w-lg mb-12">
              <Link to="/detector" className="btn-tech-solid w-full sm:w-auto flex items-center justify-center gap-2 group">
                <Shield className="w-4 h-4" />
                <span>$ safe analyze</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/simulator" className="btn-tech-dashed w-full sm:w-auto flex items-center justify-center gap-2 group">
                <Terminal className="w-4 h-4" />
                <span>→ Start Training</span>
              </Link>
            </div>

            <div className="flex flex-col items-center gap-4 text-xs font-mono text-slate-500 bg-slate-900/40 px-6 py-3 border border-slate-800/60 group cursor-default backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-secondary animate-pulse rounded-full" />
                <span className="tracking-widest uppercase">system_active: terminal_ready</span>
              </div>
              <div className="flex items-center gap-2 border-t border-slate-800 w-full pt-2 mt-1">
                <span className="text-slate-600">$</span>
                <span className="typing-cursor">npm install @safenet/core</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
