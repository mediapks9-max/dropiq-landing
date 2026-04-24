import React, { useState, useEffect } from 'react';
import { ArrowRight, Check, X, Zap, Target, Brain, TrendingUp, AlertTriangle, Globe, Layers, Eye, Sparkles, BarChart3, Radar, Award, ChevronDown, Play, Flame, Crosshair, Shield } from 'lucide-react';

export default function DropIQLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [activeProduct, setActiveProduct] = useState(0);
  const [liveCount, setLiveCount] = useState(1247);

  const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSczXVu8ZwHnzl0zLKnq5naC7eF6_CcOjGe4V9n15YSZLIXXvA/viewform?usp=publish-editor';

  useEffect(() => {
    setTimeout(() => setHeroLoaded(true), 100);
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);

    // Simulated live counter
    const counterInterval = setInterval(() => {
      setLiveCount(prev => prev + (Math.random() > 0.7 ? 1 : 0));
    }, 8000);

    // Rotate demo products
    const productInterval = setInterval(() => {
      setActiveProduct(prev => (prev + 1) % 3);
    }, 3500);

    return () => {
      window.removeEventListener('scroll', onScroll);
      clearInterval(counterInterval);
      clearInterval(productInterval);
    };
  }, []);

  const openWaitlist = () => window.open(GOOGLE_FORM_URL, '_blank');

  const demoProducts = [
    { name: 'Magnetic Posture Corrector Pro', emoji: '🧘', score: 94, label: 'WINNER', sat: 22, trend: '+340%', margin: 62 },
    { name: 'Crystal Amethyst Healing Lamp', emoji: '💎', score: 91, label: 'WINNER', sat: 18, trend: '+420%', margin: 68 },
    { name: 'Silicone Pet Grooming Glove Pro', emoji: '🐾', score: 87, label: 'WINNER', sat: 34, trend: '+145%', margin: 71 },
  ];

  const current = demoProducts[activeProduct];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-stone-200 overflow-x-hidden" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&family=Instrument+Serif&display=swap');
        .mono { font-family: 'JetBrains Mono', monospace; }
        .display { font-family: 'Instrument Serif', serif; font-weight: 400; letter-spacing: -0.02em; }

        .grid-bg {
          background-image:
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
          background-size: 60px 60px;
        }

        @keyframes pulseDot { 0%, 100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4); } 50% { box-shadow: 0 0 0 10px rgba(16, 185, 129, 0); } }
        .pulse-dot { animation: pulseDot 2s infinite; }

        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .fade-up { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }

        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
        .float { animation: float 4s ease-in-out infinite; }

        @keyframes scoreCount { from { opacity: 0; transform: scale(0.8); } to { opacity: 1; transform: scale(1); } }
        .score-animate { animation: scoreCount 0.5s ease-out; }

        @keyframes glow { 0%, 100% { opacity: 0.6; } 50% { opacity: 1; } }
        .glow { animation: glow 3s ease-in-out infinite; }

        .glow-emerald { box-shadow: 0 0 80px -20px rgba(16, 185, 129, 0.6); }
        .glow-red { box-shadow: 0 0 40px -10px rgba(239, 68, 68, 0.4); }

        .grain::after {
          content: '';
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 100;
          opacity: 0.04;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23a)'/%3E%3C/svg%3E");
        }

        .gradient-text {
          background: linear-gradient(135deg, #10b981 0%, #34d399 50%, #fbbf24 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .bloom {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }
      `}</style>

      <div className="grain"></div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-stone-800/60' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-700 rounded-md flex items-center justify-center rotate-45">
              <div className="w-4 h-4 bg-[#0a0a0f] rounded-sm -rotate-45 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full pulse-dot"></div>
              </div>
            </div>
            <div>
              <div className="display text-xl text-stone-100 leading-none">DropIQ</div>
              <div className="mono text-[9px] text-emerald-400 uppercase tracking-[0.2em] mt-0.5">Intelligence Terminal</div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <a href="#features" className="mono text-xs text-stone-400 hover:text-stone-100 tracking-wider uppercase hidden md:inline">Features</a>
            <a href="#compare" className="mono text-xs text-stone-400 hover:text-stone-100 tracking-wider uppercase hidden md:inline">Compare</a>
            <a href="#pricing" className="mono text-xs text-stone-400 hover:text-stone-100 tracking-wider uppercase hidden md:inline">Pricing</a>
            <button onClick={openWaitlist} className="bg-emerald-500 hover:bg-emerald-400 text-stone-950 px-4 py-2 rounded-md mono text-xs font-bold tracking-wider transition-colors flex items-center gap-2">
              GET EARLY ACCESS
              <ArrowRight size={12} />
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        <div className="bloom w-[600px] h-[600px] bg-emerald-500/10 -top-40 -right-40"></div>
        <div className="bloom w-[500px] h-[500px] bg-amber-500/5 top-20 -left-20"></div>

        <div className="grid-bg absolute inset-0 opacity-60"></div>

        <div className="max-w-7xl mx-auto relative">
          {/* Live badge */}
          <div className={`inline-flex items-center gap-3 px-4 py-2 bg-stone-900/60 border border-emerald-500/20 rounded-full mb-8 ${heroLoaded ? 'fade-up' : 'opacity-0'}`}>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="mono text-[10px] text-emerald-400 uppercase tracking-widest">Live Beta</span>
            </div>
            <div className="h-3 w-px bg-stone-700"></div>
            <span className="mono text-[10px] text-stone-400 tracking-wider">
              <span className="text-stone-100 font-bold">{liveCount.toLocaleString()}</span> sellers on the waitlist
            </span>
          </div>

          <div className="grid md:grid-cols-[1.2fr_1fr] gap-12 items-center">
            {/* Left: Copy */}
            <div>
              <h1 className={`display text-6xl md:text-7xl lg:text-8xl leading-[0.95] text-stone-50 mb-6 ${heroLoaded ? 'fade-up' : 'opacity-0'}`} style={{ animationDelay: '100ms' }}>
                Find winning products <span className="italic gradient-text">before</span> your competitors do.
              </h1>

              <p className={`text-lg md:text-xl text-stone-400 mb-8 max-w-xl leading-relaxed ${heroLoaded ? 'fade-up' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
                Multi-platform dropshipping intelligence across <span className="text-stone-200">AliExpress, CJ, Spocket, Zendrop, Temu</span> + 42 more. AI-scored opportunities. Real-time saturation analysis. Risk flags before you burn money.
              </p>

              <div className={`flex flex-col sm:flex-row gap-3 mb-10 ${heroLoaded ? 'fade-up' : 'opacity-0'}`} style={{ animationDelay: '300ms' }}>
                <button onClick={openWaitlist} className="group bg-emerald-500 hover:bg-emerald-400 text-stone-950 px-6 py-4 rounded-lg mono text-sm font-bold tracking-wider flex items-center justify-center gap-2 transition-all hover:shadow-2xl hover:shadow-emerald-500/30">
                  JOIN WAITLIST — FREE
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <a href="https://drop-iq-1.vercel.app/" target="_blank" rel="noopener noreferrer" className="bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 px-6 py-4 rounded-lg mono text-sm font-bold tracking-wider flex items-center justify-center gap-2 transition-all">
                  <Play size={12} fill="currentColor" />
                  SEE LIVE DEMO
                </a>
              </div>

              {/* Trust signals */}
              <div className={`flex items-center gap-6 ${heroLoaded ? 'fade-up' : 'opacity-0'}`} style={{ animationDelay: '400ms' }}>
                <div className="flex items-center gap-2">
                  <Shield size={14} className="text-emerald-400" />
                  <span className="mono text-xs text-stone-400">No credit card</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap size={14} className="text-amber-400" />
                  <span className="mono text-xs text-stone-400">50% off for life</span>
                </div>
                <div className="flex items-center gap-2">
                  <Flame size={14} className="text-orange-400" />
                  <span className="mono text-xs text-stone-400">Limited seats</span>
                </div>
              </div>
            </div>

            {/* Right: Live demo card */}
            <div className={`relative ${heroLoaded ? 'fade-up' : 'opacity-0'}`} style={{ animationDelay: '500ms' }}>
              <div className="bg-stone-900/60 backdrop-blur-xl border border-stone-800 rounded-2xl overflow-hidden glow-emerald">
                {/* Header */}
                <div className="border-b border-stone-800/60 px-5 py-3 flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/40"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/40"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/40"></div>
                  </div>
                  <div className="mono text-[10px] text-stone-500 ml-2">DropIQ / Discover / Neural Scan</div>
                  <div className="ml-auto flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></div>
                    <span className="mono text-[10px] text-emerald-400">LIVE</span>
                  </div>
                </div>

                {/* Product card */}
                <div className="p-6">
                  <div key={activeProduct} className="score-animate">
                    <div className="flex items-start justify-between mb-5">
                      <div className="flex items-center gap-3">
                        <div className="text-5xl float">{current.emoji}</div>
                        <div>
                          <div className="mono text-[9px] text-emerald-400 uppercase tracking-widest mb-1">{current.label}</div>
                          <div className="text-stone-100 text-base font-medium max-w-[200px] leading-tight">{current.name}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="mono text-[9px] text-stone-500 uppercase">AI Score</div>
                        <div className="display text-5xl text-emerald-400 leading-none mt-1">{current.score}</div>
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-3 mb-5">
                      <div className="bg-stone-950/50 border border-stone-800 rounded-lg p-3">
                        <div className="mono text-[9px] text-stone-500 uppercase">Saturation</div>
                        <div className="mono text-lg text-emerald-400 mt-1">{current.sat}%</div>
                        <div className="h-0.5 bg-stone-800 rounded-full mt-1.5 overflow-hidden">
                          <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${current.sat}%` }}></div>
                        </div>
                      </div>
                      <div className="bg-stone-950/50 border border-stone-800 rounded-lg p-3">
                        <div className="mono text-[9px] text-stone-500 uppercase">30d Trend</div>
                        <div className="mono text-lg text-amber-400 mt-1">{current.trend}</div>
                        <TrendingUp size={10} className="text-emerald-400 mt-1" />
                      </div>
                      <div className="bg-stone-950/50 border border-stone-800 rounded-lg p-3">
                        <div className="mono text-[9px] text-stone-500 uppercase">Margin</div>
                        <div className="mono text-lg text-stone-100 mt-1">{current.margin}%</div>
                        <div className="mono text-[9px] text-stone-500 mt-1">after ads</div>
                      </div>
                    </div>

                    {/* Signals */}
                    <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-3">
                      <div className="flex items-center gap-1.5 mb-2">
                        <Zap size={11} className="text-emerald-400" />
                        <span className="mono text-[9px] text-emerald-400 uppercase tracking-wider">Positive Signals</span>
                      </div>
                      <div className="space-y-1">
                        {['TikTok viral (2.1M views)', 'Low saturation', 'High margin'].map((s, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-stone-300">
                            <Check size={10} className="text-emerald-400 flex-shrink-0" />
                            <span>{s}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="border-t border-stone-800/60 px-5 py-2.5 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    {demoProducts.map((_, i) => (
                      <div key={i} className={`w-6 h-0.5 rounded-full transition-colors ${i === activeProduct ? 'bg-emerald-400' : 'bg-stone-800'}`}></div>
                    ))}
                  </div>
                  <div className="mono text-[9px] text-stone-500">scanning 2,847 products/sec</div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-gradient-to-br from-amber-500 to-orange-600 text-stone-950 px-3 py-2 rounded-lg rotate-[-3deg] shadow-2xl">
                <div className="mono text-[9px] uppercase tracking-wider opacity-80">Risk flag</div>
                <div className="text-xs font-bold">Saves avg $2.4K/mo</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="relative py-24 px-6 border-t border-stone-800/60">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="mono text-[10px] text-red-400 uppercase tracking-widest mb-3">The Hard Truth</div>
            <h2 className="display text-5xl md:text-6xl text-stone-50 leading-tight mb-4">
              <span className="italic">90% of stores fail.</span>
              <br/>It's not random.
            </h2>
            <p className="text-lg text-stone-400 max-w-2xl mx-auto">Most dropshippers lose thousands testing products that were doomed from the start. They're flying blind.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              { stat: '84%', label: 'Say finding good suppliers is their #1 problem', icon: AlertTriangle, color: 'text-red-400' },
              { stat: '$2,400', label: 'Average wasted on testing oversaturated products', icon: TrendingUp, color: 'text-orange-400' },
              { stat: '4,820', label: 'Competitors selling the same "winning" product', icon: Crosshair, color: 'text-amber-400' },
            ].map((item, i) => (
              <div key={i} className="bg-stone-900/40 border border-stone-800 rounded-2xl p-6">
                <item.icon size={20} className={`${item.color} mb-4`} />
                <div className={`display text-5xl ${item.color} leading-none mb-3`}>{item.stat}</div>
                <div className="text-stone-400 text-sm">{item.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-block bg-stone-900/60 border border-stone-800 rounded-xl px-6 py-4 text-left max-w-2xl">
              <div className="mono text-[10px] text-stone-500 uppercase tracking-wider mb-2">The real problem isn't dropshipping</div>
              <p className="text-stone-200 text-lg">The existing tools just <span className="italic text-red-400">show you products</span>. They never warn you which ones will bankrupt you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative py-24 px-6 border-t border-stone-800/60 bg-gradient-to-b from-transparent via-emerald-500/[0.02] to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="mono text-[10px] text-emerald-400 uppercase tracking-widest mb-3">The DropIQ Advantage</div>
            <h2 className="display text-5xl md:text-6xl text-stone-50 leading-tight">
              Intelligence, not just <span className="italic text-stone-500">inventory</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {[
              {
                icon: Brain,
                title: 'AI Winner Score',
                desc: 'Every product gets a 0-100 score based on margin, saturation, trend momentum, demand, reviews, and projected ROI. Instantly see if something is worth your time.',
                color: 'emerald',
                metric: '94',
                metricLabel: 'WINNER SCORE'
              },
              {
                icon: Layers,
                title: 'Cross-Platform Aggregation',
                desc: 'We scan 47 platforms simultaneously — AliExpress, CJ, Spocket, Zendrop, Temu, Banggood, Modalyst — and show you the best price and fastest shipping in one view.',
                color: 'amber',
                metric: '47',
                metricLabel: 'PLATFORMS'
              },
              {
                icon: AlertTriangle,
                title: 'Risk Flags',
                desc: 'No other tool warns you. DropIQ does. "Oversaturated (89%)", "Price war incoming", "Declining trend" — red flags before you spend a dollar on ads.',
                color: 'red',
                metric: '12+',
                metricLabel: 'RISK SIGNALS'
              },
              {
                icon: BarChart3,
                title: 'Real ROI Calculator',
                desc: 'Your margin isn\'t your profit. We factor in ad cost per acquisition, processing fees, and category-specific conversion rates. Know your real take-home.',
                color: 'blue',
                metric: '315%',
                metricLabel: 'AVG ROI'
              },
            ].map((f, i) => {
              const colors = {
                emerald: { text: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', glow: 'hover:shadow-emerald-500/20' },
                amber: { text: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', glow: 'hover:shadow-amber-500/20' },
                red: { text: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', glow: 'hover:shadow-red-500/20' },
                blue: { text: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', glow: 'hover:shadow-blue-500/20' },
              }[f.color];

              return (
                <div key={i} className={`group bg-stone-900/40 border border-stone-800 rounded-2xl p-7 hover:border-stone-700 transition-all hover:shadow-2xl ${colors.glow}`}>
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center`}>
                      <f.icon size={20} className={colors.text} />
                    </div>
                    <div className="text-right">
                      <div className={`display text-4xl ${colors.text} leading-none`}>{f.metric}</div>
                      <div className={`mono text-[9px] ${colors.text} uppercase tracking-wider mt-1 opacity-70`}>{f.metricLabel}</div>
                    </div>
                  </div>
                  <h3 className="display text-2xl text-stone-50 mb-3">{f.title}</h3>
                  <p className="text-stone-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section id="compare" className="relative py-24 px-6 border-t border-stone-800/60">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="mono text-[10px] text-amber-400 uppercase tracking-widest mb-3">The Stack Comparison</div>
            <h2 className="display text-5xl md:text-6xl text-stone-50 leading-tight">
              Not just <span className="italic">another</span> dropshipping tool
            </h2>
          </div>

          <div className="bg-stone-900/40 border border-stone-800 rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-stone-800">
                  <th className="text-left p-5 mono text-[10px] text-stone-500 uppercase tracking-wider">Feature</th>
                  <th className="text-center p-5 mono text-[10px] text-stone-500 uppercase tracking-wider">DSers</th>
                  <th className="text-center p-5 mono text-[10px] text-stone-500 uppercase tracking-wider">Spocket</th>
                  <th className="text-center p-5 mono text-[10px] text-stone-500 uppercase tracking-wider">AutoDS</th>
                  <th className="text-center p-5 bg-emerald-500/10 border-l border-r border-emerald-500/20">
                    <div className="mono text-[10px] text-emerald-400 uppercase tracking-wider font-bold">DropIQ</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feat: 'Multi-platform search', others: [false, false, 'partial'], dropiq: true },
                  { feat: 'AI product scoring', others: [false, false, false], dropiq: true },
                  { feat: 'Saturation warnings', others: [false, false, false], dropiq: true },
                  { feat: 'Real ROI calculator', others: [false, false, 'partial'], dropiq: true },
                  { feat: 'Risk flags & alerts', others: [false, false, false], dropiq: true },
                  { feat: 'Competitor tracking', others: [false, false, false], dropiq: true },
                  { feat: 'Price & stock sync', others: [true, true, true], dropiq: true },
                  { feat: 'Bulk ordering', others: [true, true, true], dropiq: true },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-stone-800/50 last:border-0">
                    <td className="p-4 text-stone-200 text-sm">{row.feat}</td>
                    {row.others.map((val, j) => (
                      <td key={j} className="p-4 text-center">
                        {val === true && <Check size={16} className="text-stone-500 mx-auto" />}
                        {val === false && <X size={16} className="text-stone-700 mx-auto" />}
                        {val === 'partial' && <div className="mono text-[9px] text-stone-500">partial</div>}
                      </td>
                    ))}
                    <td className="p-4 text-center bg-emerald-500/5 border-l border-r border-emerald-500/20">
                      {row.dropiq && <Check size={16} className="text-emerald-400 mx-auto" strokeWidth={3} />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="relative py-24 px-6 border-t border-stone-800/60">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="mono text-[10px] text-emerald-400 uppercase tracking-widest mb-3">Early Access Pricing</div>
            <h2 className="display text-5xl md:text-6xl text-stone-50 leading-tight mb-4">
              Lock in <span className="italic gradient-text">50% off</span> for life
            </h2>
            <p className="text-lg text-stone-400 max-w-2xl mx-auto">Join the waitlist now. The first 500 sellers get half off our launch pricing — forever.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              { name: 'Starter', launchPrice: 49, earlyPrice: 24, features: ['Up to 100 products tracked', 'AI scoring on all products', 'Risk flags & alerts', 'Basic competitor tracking', 'Email support'], cta: 'Claim Early Access', highlight: false },
              { name: 'Pro', launchPrice: 149, earlyPrice: 74, features: ['Unlimited product tracking', 'Real-time data (vs 24h)', 'AI content generator', 'Competitor deep-tracking', 'API access', 'Priority support'], cta: 'Claim Early Access', highlight: true, badge: 'MOST POPULAR' },
              { name: 'Agency', launchPrice: 399, earlyPrice: 199, features: ['Everything in Pro', 'Multi-account management', 'White-label reports', 'Dedicated account manager', 'Custom integrations', 'SLA guarantee'], cta: 'Claim Early Access', highlight: false },
            ].map((plan, i) => (
              <div key={i} className={`relative rounded-2xl p-7 ${plan.highlight ? 'bg-gradient-to-br from-emerald-500/10 via-stone-900 to-stone-900 border-2 border-emerald-500/40 glow-emerald' : 'bg-stone-900/40 border border-stone-800'}`}>
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-400 text-stone-950 px-3 py-1 rounded-full mono text-[10px] font-bold tracking-wider">
                    {plan.badge}
                  </div>
                )}
                <div className="mb-5">
                  <div className="display text-2xl text-stone-50 mb-2">{plan.name}</div>
                  <div className="flex items-baseline gap-2">
                    <span className="display text-5xl text-stone-50">${plan.earlyPrice}</span>
                    <span className="mono text-xs text-stone-500">/mo</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="mono text-[10px] text-stone-500 line-through">${plan.launchPrice}/mo at launch</span>
                    <span className="mono text-[10px] text-emerald-400 font-bold">-50% FOREVER</span>
                  </div>
                </div>

                <button onClick={openWaitlist} className={`w-full py-3 rounded-lg mono text-xs font-bold tracking-wider transition-colors mb-6 ${plan.highlight ? 'bg-emerald-500 hover:bg-emerald-400 text-stone-950' : 'bg-stone-800 hover:bg-stone-700 text-stone-100 border border-stone-700'}`}>
                  {plan.cta} →
                </button>

                <div className="space-y-2.5">
                  {plan.features.map((f, j) => (
                    <div key={j} className="flex items-start gap-2 text-sm text-stone-300">
                      <Check size={14} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="mono text-xs text-stone-500">No credit card needed for waitlist. You'll only pay if you decide to continue after launch.</p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-32 px-6 border-t border-stone-800/60 overflow-hidden">
        <div className="bloom w-[700px] h-[700px] bg-emerald-500/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>

        <div className="max-w-3xl mx-auto relative text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-full mb-6">
            <Flame size={12} className="text-amber-400" />
            <span className="mono text-[10px] text-amber-400 uppercase tracking-wider">{500 - Math.floor(liveCount / 3)} early seats remaining</span>
          </div>

          <h2 className="display text-5xl md:text-7xl text-stone-50 leading-tight mb-6">
            Stop guessing.
            <br/><span className="italic gradient-text">Start winning.</span>
          </h2>

          <p className="text-lg md:text-xl text-stone-400 mb-10 max-w-2xl mx-auto">
            Join {liveCount.toLocaleString()}+ sellers getting early access to the intelligence platform that's reshaping dropshipping in 2026.
          </p>

          <button onClick={openWaitlist} className="group bg-emerald-500 hover:bg-emerald-400 text-stone-950 px-8 py-5 rounded-lg mono text-sm font-bold tracking-wider inline-flex items-center gap-3 transition-all hover:shadow-2xl hover:shadow-emerald-500/40 hover:scale-105">
            CLAIM YOUR EARLY ACCESS
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="flex items-center justify-center gap-6 mt-8">
            <div className="flex items-center gap-2">
              <Shield size={14} className="text-emerald-400" />
              <span className="mono text-xs text-stone-400">No credit card</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap size={14} className="text-amber-400" />
              <span className="mono text-xs text-stone-400">2-minute signup</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-emerald-400" />
              <span className="mono text-xs text-stone-400">50% off for life</span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-stone-800/60 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 bg-gradient-to-br from-emerald-400 to-emerald-700 rounded-md flex items-center justify-center rotate-45">
              <div className="w-3 h-3 bg-[#0a0a0f] rounded-sm -rotate-45"></div>
            </div>
            <div>
              <div className="display text-sm text-stone-200 leading-none">DropIQ</div>
              <div className="mono text-[9px] text-stone-500 tracking-widest uppercase">© 2026</div>
            </div>
          </div>

          <div className="flex items-center gap-6 mono text-[10px] text-stone-500 uppercase tracking-wider">
            <a href="https://drop-iq-1.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:text-stone-300">Live Demo</a>
            <a href="#features" className="hover:text-stone-300">Features</a>
            <a href="#pricing" className="hover:text-stone-300">Pricing</a>
            <button onClick={openWaitlist} className="text-emerald-400 hover:text-emerald-300">Waitlist →</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
