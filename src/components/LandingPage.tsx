import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Globe2, 
  HelpCircle, 
  Radio, 
  Smile, 
  TrendingUp, 
  CheckCircle, 
  Music, 
  ShieldCheck, 
  Zap, 
  AlertTriangle,
  Play,
  ArrowRight,
  Sparkles,
  Users
} from 'lucide-react';
import { DeadRockLogo } from './DeadRockLogo';
import { SUPPORTED_STORES } from '../data';

interface LandingPageProps {
  onEnterPortal: () => void;
}

export function LandingPage({ onEnterPortal }: LandingPageProps) {
  // Mini Metadata QA Simulator State
  const [trackTitle, setTrackTitle] = useState('');
  const [primaryArtist, setPrimaryArtist] = useState('');
  const [hasExplicit, setHasExplicit] = useState(false);
  const [qaLogs, setQaLogs] = useState<string[]>([]);
  const [qaPassed, setQaPassed] = useState<boolean | null>(null);

  const handleRunQACheck = (e: React.FormEvent) => {
    e.preventDefault();
    const logs: string[] = [];
    let passed = true;

    if (!trackTitle.trim()) {
      logs.push("❌ Track Title cannot be blank.");
      passed = false;
    } else {
      // Emojis check
      const emojiRegex = /[\uD800-\uDFFF\u2600-\u27BF]/;
      if (emojiRegex.test(trackTitle)) {
        logs.push("❌ Warning: Emojis are strictly banned in titles across Apple Music and Spotify.");
        passed = false;
      }
      // CAPS check
      if (trackTitle === trackTitle.toUpperCase() && trackTitle.length > 4) {
        logs.push("⚠️ Recommendation: All-CAPS titles may lead to rejection unless it's an acronym.");
      }
      // Generic words check
      const lowerT = trackTitle.toLowerCase();
      if (lowerT.includes('track') || lowerT.includes('song') || lowerT.includes('audio') || lowerT.includes('mp3')) {
        logs.push("❌ Rejection threat: Titles cannot contain generic descriptive audio words (e.g., 'Track', 'Song', 'WAV').");
        passed = false;
      }
    }

    if (!primaryArtist.trim()) {
      logs.push("❌ Primary Artist Name is missing.");
      passed = false;
    } else {
      if (primaryArtist.toLowerCase().includes('feat') || primaryArtist.toLowerCase().includes('&')) {
        logs.push("❌ Rejection risk: Additional artists must be sent as separate entities instead of being formatted in the primary artist text field.");
        passed = false;
      }
    }

    if (passed) {
      logs.push("⚡ Metadata structure matches worldwide store policies (Apple, Spotify, TikTok standards) perfectly.");
    }

    setQaLogs(logs);
    setQaPassed(passed);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-red-950/20 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-zinc-900/30 blur-[150px] pointer-events-none" />

      {/* Navigation header */}
      <nav className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900/80 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <DeadRockLogo size="md" />
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-zinc-400 hover:text-red-500 transition-colors">Features</a>
            <a href="#stores" className="text-sm font-medium text-zinc-400 hover:text-red-500 transition-colors">Global Outlets</a>
            <a href="#validation" className="text-sm font-medium text-zinc-400 hover:text-red-500 transition-colors">QA Sandbox</a>
            <a href="#about" className="text-sm font-medium text-zinc-400 hover:text-red-500 transition-colors">Our Ethos</a>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onEnterPortal}
              id="btn-nav-enter-portal"
              className="px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider bg-red-600 hover:bg-red-500 text-white shadow-xl shadow-red-900/20 active:translate-y-[1px] hover:scale-[1.02] cursor-pointer transition-all flex items-center gap-2"
            >
              <span>Artist Console</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-4 pt-16 sm:pt-24 lg:pt-32 pb-16 max-w-7xl mx-auto flex flex-col items-center text-center z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/20 bg-red-950/20 text-red-400 text-xs font-mono font-bold uppercase tracking-wider mb-8"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>New 2026 Core Release Engine v4.2</span>
        </motion.div>

        <motion.h1 
          className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight max-w-4xl text-neutral-50 leading-tight"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Distribute Raw Music Worldwide. <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-600 to-zinc-400">
            Keep 100% Core Splits.
          </span>
        </motion.h1>

        <motion.p 
          className="mt-6 text-zinc-400 text-base sm:text-xl max-w-2xl font-normal leading-relaxed"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Replace standard distributor latency. Move your records directly to Spotify, Apple Music, TikTok, JOOX, and 150+ stores instantly. Dead Rock Records provides musicians heavy-duty infrastructure without standard percentage claws.
        </motion.p>

        <motion.div 
          className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <button
            onClick={onEnterPortal}
            id="btn-hero-launch"
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-wider bg-red-600 hover:bg-red-500 text-white shadow-2xl shadow-red-600/30 active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer"
          >
            <Music className="w-5 h-5" />
            <span>Launch Distribution Desk</span>
          </button>
          
          <a
            href="#validation"
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-wider border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 hover:border-zinc-700 text-zinc-300 transition-all flex items-center justify-center gap-2"
          >
            <span>Run Store Compliance Sandbox</span>
          </a>
        </motion.div>

        {/* Global Stores Sliding Strip / Grid */}
        <div id="stores" className="mt-20 sm:mt-28 w-full border-t border-b border-zinc-900/80 py-8 bg-zinc-950/60 backdrop-blur-sm">
          <p className="text-zinc-500 text-xs font-mono tracking-[0.2em] uppercase font-bold text-center mb-6">
            Directly Connected Major Digital Platforms & Asian Powerhouses
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-10 gap-4 max-w-6xl mx-auto px-4 pr-4">
            {SUPPORTED_STORES.map(store => (
              <div 
                key={store.id} 
                className="flex flex-col items-center justify-center p-3 rounded-xl border border-zinc-900 bg-zinc-950 hover:border-red-900/50 hover:bg-neutral-900/40 transition-all group pointer-events-default"
              >
                <span className="text-2xl group-hover:scale-110 duration-200">{store.logo}</span>
                <span className="text-[10px] font-mono tracking-tight text-zinc-400 font-medium mt-1.5">{store.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Blocks Section */}
      <section id="features" className="py-20 sm:py-28 bg-zinc-950/40 border-t border-zinc-900 relative">
        <div className="absolute top-[30%] right-[-10%] w-[30%] h-[30%] rounded-full bg-red-950/10 blur-[130px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-neutral-50 mb-4">
              Everything Your Record Label Or Band Demands.
            </h2>
            <p className="text-zinc-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
              No subscription limits. Upload unlimited single and folder records to worldwide platforms with built-in financial splitting tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-2xl border border-zinc-950 bg-gradient-to-b from-zinc-900/60 to-zinc-950 hover:border-red-900/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-red-950/50 border border-red-800/30 flex items-center justify-center mb-6">
                <Globe2 className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-neutral-50 mb-3">Global Stream Ingress</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Connect deeply with listeners across multiple continents. From mainstream platforms like Spotify & Apple Music to regional essentials in Asia-Pacific such as NetEase, QQ, JOOX and TikTok.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-2xl border border-zinc-950 bg-gradient-to-b from-zinc-900/60 to-zinc-950 hover:border-red-900/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-red-950/50 border border-red-800/30 flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-neutral-50 mb-3">Direct Financial Splits</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Add producers, writers, and band members directly in the catalog upload engine. The platform automatically separates royalty streams on payout requests to prevent manual sheet headaches.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-2xl border border-zinc-950 bg-gradient-to-b from-zinc-900/60 to-zinc-950 hover:border-red-900/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-red-950/50 border border-red-800/30 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-neutral-50 mb-3">2026 Core Smart QA</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Avoid metadata rejections before they happen. Our built-in verification sandbox continuously audits cover sizes, explicit symbols, co-artist tags, and names to assure release speeds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Metadata Sandbox Section */}
      <section id="validation" className="py-16 sm:py-24 bg-zinc-900/25 border-t border-b border-zinc-900 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-red-500">Aesthetic QC Simulator</span>
            <h2 className="text-3xl font-black text-neutral-50 mt-2">Check Your Release Metadata</h2>
            <p className="text-zinc-400 text-sm mt-3 max-w-lg mx-auto">
              Simulate Apple Music & Spotify metadata compliance testing. Correct details before clicking distribute.
            </p>
          </div>

          <div className="p-6 sm:p-10 rounded-2xl border border-zinc-800 bg-zinc-950/80 shadow-2xl relative">
            <div className="absolute top-4 right-4 text-[10px] font-mono uppercase bg-zinc-900 text-zinc-500 px-2 py-0.5 border border-zinc-800 rounded">
              Local Validator
            </div>

            <form onSubmit={handleRunQACheck} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">Track Title</label>
                  <input
                    type="text"
                    value={trackTitle}
                    onChange={(e) => setTrackTitle(e.target.value)}
                    placeholder="e.g. Iron Crown, NOT 'Iron Crown (demo).mp3'"
                    className="w-full px-4 py-3 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 text-sm transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">Primary Artist Name</label>
                  <input
                    type="text"
                    value={primaryArtist}
                    onChange={(e) => setPrimaryArtist(e.target.value)}
                    placeholder="e.g. Broken Alloys"
                    className="w-full px-4 py-3 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 text-sm transition-all"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="flag-chk"
                  checked={hasExplicit}
                  onChange={(e) => setHasExplicit(e.target.checked)}
                  className="w-4 h-4 rounded border-zinc-800 text-red-600 bg-zinc-900 focus:ring-red-600 focus:ring-offset-zinc-950"
                />
                <label htmlFor="flag-chk" className="text-xs text-zinc-300 font-medium select-none">
                  Content contains explicit lyrics (curse words or non-auditor safe material)
                </label>
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  id="btn-run-qa"
                  className="flex-1 bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-5 rounded-lg text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Verify Compliance
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTrackTitle('Bury the Sun');
                    setPrimaryArtist('Ghost Circuit');
                    setHasExplicit(false);
                    setQaLogs([]);
                    setQaPassed(null);
                  }}
                  className="px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 text-xs transition-colors"
                >
                  Load Example
                </button>
              </div>
            </form>

            {/* QA Feedback block */}
            {qaLogs.length > 0 && (
              <div className="mt-8 border-t border-zinc-900 pt-6 animate-fadeIn">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
                  <span>QA Compliance Report</span>
                  {qaPassed ? (
                    <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 px-1.5 py-0.5 rounded uppercase font-bold">Passed</span>
                  ) : (
                    <span className="text-[10px] bg-red-950 text-red-400 border border-red-800 px-1.5 py-0.5 rounded uppercase font-bold">Issues Found</span>
                  )}
                </h4>

                <div className="space-y-2 bg-gradient-to-r from-zinc-900 to-zinc-950 p-4 rounded-lg border border-zinc-800 max-h-56 overflow-y-auto">
                  {qaLogs.map((log, idx) => (
                    <div key={idx} className="text-xs flex items-start gap-2.5 font-sans">
                      <span className="leading-relaxed text-zinc-300">{log}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Comparison section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-red-500">Standard Comparison</span>
          <h2 className="text-3xl sm:text-4xl font-black text-neutral-50 mt-2">Why Switch From Legacy Distributors?</h2>
          <p className="text-zinc-400 text-sm mt-3">
            See how the newer 2026 Dead Rock Records model removes standard friction points.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-zinc-900 bg-zinc-950 shadow-xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-zinc-800/80 bg-zinc-900/30 font-mono text-xs uppercase tracking-wider text-zinc-400">
                <th className="p-6">Feature Metric</th>
                <th className="p-6 text-red-500 bg-red-950/10">Dead Rock Records (2026)</th>
                <th className="p-6">Kami Records (Legacy)</th>
                <th className="p-6">Standard Competitors</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900 text-zinc-300 font-sans">
              <tr>
                <td className="p-6 font-medium">Global Asian Stores (QQ, Netease, JOOX)</td>
                <td className="p-6 text-red-400 bg-red-950/10 font-bold flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> Native (Direct Integration)
                </td>
                <td className="p-6">Partial</td>
                <td className="p-6 text-zinc-500">Requires Heavy Add-ons</td>
              </tr>
              <tr>
                <td className="p-6 font-medium">Royalty Split Automation</td>
                <td className="p-6 text-white bg-red-950/10 font-medium">
                  <CheckCircle className="w-4 h-4 inline-block text-emerald-500 mr-1.5" /> Direct Co-artist Invites
                </td>
                <td className="p-6 text-zinc-400">Manual splits spreadsheet</td>
                <td className="p-6 text-zinc-500">Paid monthly membership add-on</td>
              </tr>
              <tr>
                <td className="p-6 font-medium">Distribution Fees</td>
                <td className="p-6 text-white bg-red-950/10 font-medium">
                  <span className="bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-800 text-xs font-bold font-mono">FREE / VIP Split</span>
                </td>
                <td className="p-6">Free (Standard Split)</td>
                <td className="p-6 text-zinc-500">$20 - $40/year per band</td>
              </tr>
              <tr>
                <td className="p-6 font-medium">Store Deliver Times</td>
                <td className="p-6 text-white bg-red-950/10 font-medium">
                  🚀 48 - 72 Hours (Automated QC)
                </td>
                <td className="p-6">5 - 7 Business Days</td>
                <td className="p-6 text-zinc-500">7 - 14 Days</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Hero CTA bottom banner */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-zinc-950 to-neutral-950 border-t border-zinc-900/60 relative z-10 text-center">
        <div className="absolute inset-0 bg-red-950/5 pointer-events-none" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-5xl font-black text-neutral-50 tracking-tight">
            Claim Your Rock Identity.
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-4 max-w-lg mx-auto">
            Our distribution desk is open. Join millions of indie musicians distributing tracks with direct billing splits and live analytics.
          </p>
          <div className="mt-8">
            <button
              onClick={onEnterPortal}
              id="btn-footer-launch"
              className="px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-wider bg-zinc-100 hover:bg-zinc-200 text-zinc-950 shadow-xl transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4 text-zinc-950" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-zinc-950 bg-neutral-950/90 py-10 text-center text-xs text-zinc-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <DeadRockLogo iconOnly size="sm" />
            <span>&copy; {new Date().getFullYear()} Dead Rock Records. Formerly platforming as Kamirecords. All Rights Reserved.</span>
          </div>
          <div className="flex gap-6 text-zinc-400">
            <a href="#features" className="hover:text-red-500 transition-colors">Privacy</a>
            <a href="#stores" className="hover:text-red-500 transition-colors">Terms of Service</a>
            <a href="#validation" className="hover:text-red-500 transition-colors">Distribution Rules</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
export default LandingPage;
