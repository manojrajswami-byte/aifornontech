import React, { useState, useEffect } from 'react';
import { CheckCircle, Map, Building2, Zap, Brain, BarChart, Bot, Rocket, Microscope, Cloud, BookOpen, Briefcase, ExternalLink, RefreshCw, ChevronDown, ChevronUp, Lightbulb, Paperclip } from 'lucide-react';
import { PHASES } from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState('tracker');
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [openPhases, setOpenPhases] = useState<Record<number, boolean>>({ 0: true });
  const [lastSaved, setLastSaved] = useState('Progress saved in browser');
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    try {
      const s = localStorage.getItem('ai_rm_2026');
      if (s) setChecked(JSON.parse(s));
    } catch (e) {}
  }, []);

  const saveState = (newChecked: Record<string, boolean>) => {
    try {
      localStorage.setItem('ai_rm_2026', JSON.stringify(newChecked));
    } catch (e) {}
    const d = new Date();
    setLastSaved(`Saved: ${d.toLocaleTimeString()}`);
  };

  const toggleTask = (id: string) => {
    const newChecked = { ...checked, [id]: !checked[id] };
    setChecked(newChecked);
    saveState(newChecked);
    showToast(newChecked[id] ? '✅ Task completed!' : '↩ Task unchecked');
  };

  const togglePhase = (id: number) => {
    setOpenPhases(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const resetAll = () => {
    if (confirm('Reset all progress? This cannot be undone.')) {
      setChecked({});
      try { localStorage.removeItem('ai_rm_2026'); } catch (e) {}
      setLastSaved('Progress cleared');
      showToast('🔄 Progress reset');
    }
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2500);
  };

  const totalTasks = PHASES.reduce((s, p) => s + p.tasks.length, 0);
  const doneTasks = Object.values(checked).filter(Boolean).length;
  const badgeIds = PHASES.flatMap(p => p.tasks.filter(t => t.badge).map(t => t.id));
  const badgesEarned = badgeIds.filter(id => checked[id]).length;
  const overallPct = Math.round((doneTasks / totalTasks) * 100) || 0;

  return (
    <div className="flex min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-blue-500/30">
      {/* Sidebar */}
      <aside className="hidden md:flex w-52 flex-shrink-0 bg-[#0B1120] border-r border-slate-700 sticky top-0 h-screen flex-col overflow-y-auto">
        <div className="p-4 pb-3 border-b border-slate-700">
          <div className="text-xs font-bold text-blue-400 tracking-wide">AI Roadmap 2026</div>
          <div className="text-[10px] text-slate-500 mt-1">B.Com → Google AI Pro · Bengaluru</div>
        </div>
        <nav className="p-2 flex-1">
          <div className="text-[9px] tracking-widest text-slate-500 uppercase p-2 pb-1">Navigation</div>
          <button onClick={() => setActiveTab('tracker')} className={`flex items-center gap-2 p-2 rounded-md cursor-pointer text-xs w-full text-left transition-colors ${activeTab === 'tracker' ? 'bg-slate-800 text-slate-100' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'}`}><CheckCircle size={14} /> Progress Tracker</button>
          <button onClick={() => setActiveTab('roadmap')} className={`flex items-center gap-2 p-2 rounded-md cursor-pointer text-xs w-full text-left transition-colors ${activeTab === 'roadmap' ? 'bg-slate-800 text-slate-100' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'}`}><Map size={14} /> Full Roadmap</button>
          <button onClick={() => setActiveTab('companies')} className={`flex items-center gap-2 p-2 rounded-md cursor-pointer text-xs w-full text-left transition-colors ${activeTab === 'companies' ? 'bg-slate-800 text-slate-100' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'}`}><Building2 size={14} /> Companies</button>
          
          <div className="text-[9px] tracking-widest text-slate-500 uppercase p-2 pb-1 mt-2">Phases</div>
          {PHASES.map(p => {
            const done = p.tasks.filter(t => checked[t.id]).length;
            const pct = Math.round((done / p.tasks.length) * 100) || 0;
            const Icon = p.icon;
            return (
              <button key={p.id} onClick={() => { setActiveTab('tracker'); setOpenPhases({ ...openPhases, [p.id]: true }); setTimeout(() => document.getElementById(`phc${p.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100); }} className="flex items-center gap-2 p-2 rounded-md cursor-pointer text-xs text-slate-400 hover:bg-slate-800 hover:text-slate-100 transition-colors w-full text-left">
                <Icon size={14} style={{ color: p.color }} />
                <span className="truncate">{p.label}</span>
                <span className="ml-auto text-[10px] font-bold px-1.5 rounded-full bg-slate-700" style={{ color: p.color }}>{pct}%</span>
              </button>
            );
          })}

          <div className="text-[9px] tracking-widest text-slate-500 uppercase p-2 pb-1 mt-2">Quick Links</div>
          <a href="https://aistudio.google.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 p-2 rounded-md cursor-pointer text-xs text-slate-400 hover:bg-slate-800 hover:text-slate-100 transition-colors"><Microscope size={14} /> AI Studio</a>
          <a href="https://cloud.google.com/free" target="_blank" rel="noreferrer" className="flex items-center gap-2 p-2 rounded-md cursor-pointer text-xs text-slate-400 hover:bg-slate-800 hover:text-slate-100 transition-colors"><Cloud size={14} /> Cloud Free Tier</a>
          <a href="https://www.kaggle.com/learn" target="_blank" rel="noreferrer" className="flex items-center gap-2 p-2 rounded-md cursor-pointer text-xs text-slate-400 hover:bg-slate-800 hover:text-slate-100 transition-colors"><BookOpen size={14} /> Kaggle Learn</a>
          <a href="https://careers.google.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 p-2 rounded-md cursor-pointer text-xs text-slate-400 hover:bg-slate-800 hover:text-slate-100 transition-colors"><Briefcase size={14} /> Google Careers</a>
        </nav>
        <div className="p-3.5 border-t border-slate-700">
          <div className="text-[10px] text-slate-500 mb-1.5">{lastSaved}</div>
          <button onClick={resetAll} className="w-full p-1.5 bg-transparent border border-slate-700 text-slate-500 rounded-md cursor-pointer text-[11px] transition-colors hover:border-red-500 hover:text-red-500 flex items-center justify-center gap-1.5"><RefreshCw size={12} /> Reset All Progress</button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 overflow-y-auto">
        {/* Hero */}
        <div className="bg-gradient-to-br from-blue-700 to-sky-500 p-5 md:p-7 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-60 h-60 rounded-full bg-white/5"></div>
          <div className="absolute -bottom-16 left-1/3 w-72 h-72 rounded-full bg-white/5"></div>
          <div className="relative z-10">
            <div className="text-[10px] tracking-widest text-white/70 uppercase mb-1.5">AI Career Roadmap · Bengaluru 2026</div>
            <div className="text-2xl md:text-3xl font-extrabold text-white leading-tight">B.Com → Google AI Professional</div>
            <div className="text-xs md:text-sm text-white/80 mt-1.5">24-week transformation plan · All resources linked · Progress saved in browser</div>
            <div className="flex items-center gap-5 mt-4 flex-wrap">
              <div className="flex gap-4 flex-wrap">
                <div><div className="text-2xl font-extrabold text-white leading-none">{doneTasks}</div><div className="text-[10px] text-white/70 mt-0.5">Tasks Done</div></div>
                <div><div className="text-2xl font-extrabold text-white leading-none">{totalTasks}</div><div className="text-[10px] text-white/70 mt-0.5">Total Tasks</div></div>
                <div><div className="text-2xl font-extrabold text-white leading-none">{badgesEarned}</div><div className="text-[10px] text-white/70 mt-0.5">Google Badges</div></div>
              </div>
              <div className="flex-1 min-w-[180px]">
                <div className="flex justify-between text-white/85 text-xs mb-1.5"><span>Overall Progress</span><span>{overallPct}%</span></div>
                <div className="bg-white/25 rounded-full h-1.5 overflow-hidden">
                  <div className="h-full rounded-full bg-white transition-all duration-500" style={{ width: `${overallPct}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Badge Banner */}
        {badgesEarned > 0 && (
          <div className="bg-gradient-to-r from-violet-700 to-violet-600 py-2 px-7 flex items-center justify-center gap-2">
            <span className="text-white text-sm">🏅 You've earned {badgesEarned} Google badge{badgesEarned > 1 ? 's' : ''}! Add them to LinkedIn now.</span>
          </div>
        )}

        {/* Tabs Nav */}
        <div className="flex gap-1 px-4 md:px-7 pt-3 bg-slate-800 border-b border-slate-700 flex-wrap">
          <button onClick={() => setActiveTab('tracker')} className={`px-3.5 py-2 text-sm font-semibold border-b-2 transition-colors flex items-center gap-1.5 ${activeTab === 'tracker' ? 'text-slate-100 border-blue-600' : 'text-slate-500 border-transparent hover:text-slate-100'}`}><CheckCircle size={16} /> Progress Tracker</button>
          <button onClick={() => setActiveTab('roadmap')} className={`px-3.5 py-2 text-sm font-semibold border-b-2 transition-colors flex items-center gap-1.5 ${activeTab === 'roadmap' ? 'text-slate-100 border-blue-600' : 'text-slate-500 border-transparent hover:text-slate-100'}`}><Map size={16} /> Full Roadmap</button>
          <button onClick={() => setActiveTab('companies')} className={`px-3.5 py-2 text-sm font-semibold border-b-2 transition-colors flex items-center gap-1.5 ${activeTab === 'companies' ? 'text-slate-100 border-blue-600' : 'text-slate-500 border-transparent hover:text-slate-100'}`}><Building2 size={16} /> Companies & Salaries</button>
        </div>

        {/* Content */}
        <div className="p-4 md:p-7 pb-16">
          
          {/* Tracker Tab */}
          {activeTab === 'tracker' && (
            <div className="animate-in fade-in duration-300">
              {/* QS Banner */}
              {PHASES[0].tasks.filter(t => checked[t.id]).length < PHASES[0].tasks.length && (
                <div className="bg-gradient-to-br from-violet-900/30 to-violet-600/15 border border-violet-600/40 rounded-xl p-3.5 mb-4 flex items-center gap-3 flex-wrap">
                  <span className="text-2xl">⚡</span>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-violet-300">Start here — 70 minutes, 3 free Google badges</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Complete courses 1, 2 & 3 this weekend before Week 1. All links verified & live.</p>
                  </div>
                  <button onClick={() => { setOpenPhases({ ...openPhases, 0: true }); document.getElementById('phc0')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className="bg-violet-600 hover:bg-violet-700 text-white border-none py-1.5 px-3.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors">Open Quick Start ⚡</button>
                </div>
              )}

              {/* Pills */}
              <div className="flex gap-2 mb-5 flex-wrap">
                {PHASES.map(p => {
                  const done = p.tasks.filter(t => checked[t.id]).length;
                  const pct = Math.round((done / p.tasks.length) * 100) || 0;
                  const Icon = p.icon;
                  return (
                    <div key={p.id} onClick={() => { setOpenPhases({ ...openPhases, [p.id]: true }); document.getElementById(`phc${p.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className="flex-1 min-w-[85px] bg-slate-800 border border-slate-700 rounded-xl p-2.5 cursor-pointer transition-colors hover:border-slate-500" style={{ borderColor: `${p.color}40` }}>
                      <div className="flex justify-between items-center mb-1">
                        <Icon size={14} style={{ color: p.color }} />
                        <span className="text-[11px] font-bold" style={{ color: p.color }}>{done}/{p.tasks.length}</span>
                      </div>
                      <div className="text-[9px] text-slate-400 mb-1 truncate">{p.label} · {p.weeks}</div>
                      <div className="bg-white/10 rounded-full h-1 overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-500" style={{ background: p.color, width: `${pct}%` }}></div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Phase Cards */}
              <div>
                {PHASES.map(p => {
                  const done = p.tasks.filter(t => checked[t.id]).length;
                  const pct = Math.round((done / p.tasks.length) * 100) || 0;
                  const isOpen = openPhases[p.id];
                  const Icon = p.icon;
                  const circ = 2 * Math.PI * 17;

                  return (
                    <div key={p.id} id={`phc${p.id}`} className={`bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden mb-3 transition-shadow hover:shadow-lg hover:shadow-black/40 ${p.id === 0 ? 'border-violet-800 shadow-[0_0_18px_rgba(124,58,237,0.12)]' : ''}`}>
                      <div onClick={() => togglePhase(p.id)} className={`flex items-center gap-3 p-3.5 cursor-pointer transition-colors hover:bg-white/5 border-b ${isOpen ? 'border-slate-700' : 'border-transparent'}`}>
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-white" style={{ background: p.color }}>
                          <Icon size={20} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[15px] font-bold truncate">{p.title}</span>
                            {p.tag && <span className="text-[9px] tracking-wider px-1.5 py-0.5 rounded-full font-bold text-white" style={{ background: p.color }}>{p.tag}</span>}
                            {pct === 100 && <span className="text-[9px] tracking-wider px-1.5 py-0.5 rounded-full font-bold text-white" style={{ background: p.color }}>✓ DONE</span>}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5 truncate">{p.weeks} · {done}/{p.tasks.length} tasks {p.id === 0 && `· ${badgesEarned}/${badgeIds.length} badges`}</div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <svg className="transform -rotate-90 w-10 h-10">
                            <circle cx="20" cy="20" r="17" fill="none" stroke="#334155" strokeWidth="4" />
                            <circle cx="20" cy="20" r="17" fill="none" stroke={p.color} strokeWidth="4" strokeLinecap="round" strokeDasharray={`${(pct / 100) * circ} ${circ}`} className="transition-all duration-500" />
                          </svg>
                          <div className={`text-slate-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                            <ChevronDown size={20} />
                          </div>
                        </div>
                      </div>
                      
                      {isOpen && (
                        <>
                          <div className="p-2.5 px-4 text-xs text-slate-400 italic border-b border-slate-700">🎯 {p.goal}</div>
                          <div>
                            {p.tasks.map(t => {
                              const isChecked = checked[t.id];
                              return (
                                <TaskItem key={t.id} task={t} isChecked={isChecked} color={p.color} onToggle={() => toggleTask(t.id)} />
                              );
                            })}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="bg-gradient-to-br from-blue-700/15 to-sky-500/10 border border-blue-700/30 rounded-xl p-4 md:p-5 text-center mt-7">
                <p className="text-blue-300 text-sm italic leading-relaxed">"Your B.Com degree is not a disadvantage. It is your moat.<br className="hidden md:block" />No one else in the room can explain a P&L <em>and</em> build an AI agent."</p>
              </div>
            </div>
          )}

          {/* Roadmap Tab */}
          {activeTab === 'roadmap' && (
            <div className="animate-in fade-in duration-300">
              <div className="mb-5 pb-2.5 border-b-2 border-slate-700">
                <h2 className="text-xl font-bold">Complete 24-Week Roadmap</h2>
                <p className="text-xs text-slate-400 mt-1">All phases, all resources, all links — your full plan from B.Com to Google AI Professional.</p>
              </div>
              
              {PHASES.map(p => {
                const Icon = p.icon;
                return (
                  <div key={p.id} className="mb-6">
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-white" style={{ background: p.color }}>
                        <Icon size={16} />
                      </div>
                      <div>
                        <div className="text-sm font-bold" style={{ color: p.color }}>{p.label} — {p.title}</div>
                        <div className="text-[11px] text-slate-400">{p.weeks} · {p.goal}</div>
                      </div>
                    </div>
                    {p.tasks.map(t => (
                      <div key={t.id} className="bg-slate-800 border border-slate-700 rounded-xl p-3 mb-2 border-l-4" style={{ borderLeftColor: p.color }}>
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className="text-sm font-semibold">{t.title}</span>
                          {t.badge && <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-violet-500 text-violet-400 bg-violet-600/10">🏅 Badge</span>}
                          {t.dur && <span className="text-[10px] text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded-full border border-slate-700">{t.dur}</span>}
                        </div>
                        <div className="text-xs text-slate-400 leading-relaxed">{t.desc}</div>
                        <div className="text-[11px] text-slate-400 mt-1.5 italic leading-relaxed">💡 {t.tip}</div>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {(t.resources || [{ l: 'Open Resource', u: t.url }]).map((r, i) => (
                            <a key={i} href={r.u} target="_blank" rel="noreferrer" className="text-[11px] px-2 py-1 rounded-md border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors flex items-center gap-1">
                              <ExternalLink size={10} /> {r.l}
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
              
              <div className="bg-gradient-to-br from-blue-700/15 to-sky-500/10 border border-blue-700/30 rounded-xl p-4 md:p-5 text-center mt-7">
                <p className="text-blue-300 text-sm italic leading-relaxed">"Your B.Com degree is not a disadvantage. It is your moat.<br className="hidden md:block" />No one else in the room can explain a P&L <em>and</em> build an AI agent."</p>
              </div>
            </div>
          )}

          {/* Companies Tab */}
          {activeTab === 'companies' && (
            <div className="animate-in fade-in duration-300">
              <div className="mb-5 pb-2.5 border-b-2 border-slate-700">
                <h2 className="text-xl font-bold">Companies to Apply After Week 24</h2>
                <p className="text-xs text-slate-400 mt-1">Actively hiring in Bengaluru for roles that match your exact skill profile.</p>
              </div>

              <div className="text-[15px] font-bold mb-3">📈 Realistic Salary Progression</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-3">
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-3.5 border-t-4 border-t-emerald-600">
                  <div className="text-[9px] font-bold tracking-wider uppercase mb-1.5 text-emerald-600">After Week 24</div>
                  <div className="text-lg font-extrabold mb-1 text-emerald-600">₹6 – 10 LPA</div>
                  <div className="text-xs text-slate-400 leading-snug mb-1.5">Prompt Engineer · AI Business Analyst · AI Content Strategist</div>
                  <div className="text-[11px] text-slate-500 italic">Prompt Engineering + 3 Portfolio Projects</div>
                </div>
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-3.5 border-t-4 border-t-blue-600">
                  <div className="text-[9px] font-bold tracking-wider uppercase mb-1.5 text-blue-600">12 – 18 months</div>
                  <div className="text-lg font-extrabold mb-1 text-blue-600">₹12 – 18 LPA</div>
                  <div className="text-xs text-slate-400 leading-snug mb-1.5">Customer Success Manager (AI) · AI Product Analyst</div>
                  <div className="text-[11px] text-slate-500 italic">SQL + BigQuery + Vertex AI Agent</div>
                </div>
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-3.5 border-t-4 border-t-amber-600">
                  <div className="text-[9px] font-bold tracking-wider uppercase mb-1.5 text-amber-600">3 – 5 years</div>
                  <div className="text-lg font-extrabold mb-1 text-amber-600">₹20 – 35 LPA</div>
                  <div className="text-xs text-slate-400 leading-snug mb-1.5">Solutions Consultant · AI Product Manager</div>
                  <div className="text-[11px] text-slate-500 italic">Full stack: Data + Agents + RAG</div>
                </div>
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-3.5 border-t-4 border-t-pink-600">
                  <div className="text-[9px] font-bold tracking-wider uppercase mb-1.5 text-pink-600">5 – 7 years</div>
                  <div className="text-lg font-extrabold mb-1 text-pink-600">₹35 – 50 LPA+</div>
                  <div className="text-xs text-slate-400 leading-snug mb-1.5">Senior AI Consultant · Google Cloud Specialist</div>
                  <div className="text-[11px] text-slate-500 italic">Domain expertise + leadership</div>
                </div>
              </div>

              <div className="text-[15px] font-bold mt-7 mb-2.5 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block"></span> Tier 1 — Apply Immediately After Week 24
              </div>
              <p className="text-xs text-slate-500 mb-3">Highest volume, lowest degree barriers. Start here.</p>
              <div className="overflow-x-auto rounded-xl border border-slate-700">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-blue-700 text-white">
                      <th className="p-2.5 text-xs font-semibold">Company</th>
                      <th className="p-2.5 text-xs font-semibold">Roles to Search</th>
                      <th className="p-2.5 text-xs font-semibold">Salary</th>
                      <th className="p-2.5 text-xs font-semibold">Apply</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs">
                    <tr className="border-b border-slate-700/50 hover:bg-white/5">
                      <td className="p-2.5 font-bold">Accenture</td>
                      <td className="p-2.5 text-slate-400">Prompt Engineer · AI Business Analyst</td>
                      <td className="p-2.5 font-bold text-emerald-500">₹4.8–6 LPA</td>
                      <td className="p-2.5">
                        <div className="flex gap-1.5 flex-wrap">
                          <a href="https://www.accenture.com/in-en/careers" target="_blank" rel="noreferrer" className="px-2 py-1 rounded border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors whitespace-nowrap">Portal ↗</a>
                          <a href="https://www.accenture.com/in-en/careers/jobsearch?jk=prompt+engineer&jl=bengaluru" target="_blank" rel="noreferrer" className="px-2 py-1 rounded border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors whitespace-nowrap">Search ↗</a>
                        </div>
                      </td>
                    </tr>
                    <tr className="border-b border-slate-700/50 bg-white/[0.02] hover:bg-white/5">
                      <td className="p-2.5 font-bold">TCS</td>
                      <td className="p-2.5 text-slate-400">AI Analyst · GenAI Consultant · Prompt Engineer</td>
                      <td className="p-2.5 font-bold text-emerald-500">₹3.6–7 LPA</td>
                      <td className="p-2.5">
                        <div className="flex gap-1.5 flex-wrap">
                          <a href="https://www.tcs.com/careers" target="_blank" rel="noreferrer" className="px-2 py-1 rounded border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors whitespace-nowrap">Portal ↗</a>
                          <a href="https://ibegin.tcs.com/iBegin/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors whitespace-nowrap">Search ↗</a>
                        </div>
                      </td>
                    </tr>
                    <tr className="border-b border-slate-700/50 hover:bg-white/5">
                      <td className="p-2.5 font-bold">Infosys</td>
                      <td className="p-2.5 text-slate-400">Business Analyst (AI) · LLM Analyst</td>
                      <td className="p-2.5 font-bold text-emerald-500">₹3.6–6 LPA</td>
                      <td className="p-2.5">
                        <div className="flex gap-1.5 flex-wrap">
                          <a href="https://www.infosys.com/careers/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors whitespace-nowrap">Portal ↗</a>
                          <a href="https://career.infosys.com/joblist" target="_blank" rel="noreferrer" className="px-2 py-1 rounded border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors whitespace-nowrap">Search ↗</a>
                        </div>
                      </td>
                    </tr>
                    <tr className="border-b border-slate-700/50 bg-white/[0.02] hover:bg-white/5">
                      <td className="p-2.5 font-bold">Wipro</td>
                      <td className="p-2.5 text-slate-400">Data Analyst · AI Analyst · GenAI Business Analyst</td>
                      <td className="p-2.5 font-bold text-emerald-500">₹4–7 LPA</td>
                      <td className="p-2.5">
                        <div className="flex gap-1.5 flex-wrap">
                          <a href="https://careers.wipro.com/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors whitespace-nowrap">Portal ↗</a>
                          <a href="https://careers.wipro.com/careers-home/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors whitespace-nowrap">Search ↗</a>
                        </div>
                      </td>
                    </tr>
                    <tr className="hover:bg-white/5">
                      <td className="p-2.5 font-bold">Turing</td>
                      <td className="p-2.5 text-slate-400">AI Quality Analyst · Gemini Evaluator</td>
                      <td className="p-2.5 font-bold text-emerald-500">₹6–10 LPA</td>
                      <td className="p-2.5">
                        <div className="flex gap-1.5 flex-wrap">
                          <a href="https://www.turing.com/jobs" target="_blank" rel="noreferrer" className="px-2 py-1 rounded border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors whitespace-nowrap">Portal ↗</a>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="text-[15px] font-bold mt-7 mb-2.5 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block"></span> Tier 2 — Apply After 12–18 Months of Experience
              </div>
              <p className="text-xs text-slate-500 mb-3">Work at Tier 1 first, then move up to these higher-paying roles.</p>
              <div className="overflow-x-auto rounded-xl border border-slate-700">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-blue-700 text-white">
                      <th className="p-2.5 text-xs font-semibold">Company</th>
                      <th className="p-2.5 text-xs font-semibold">Roles to Search</th>
                      <th className="p-2.5 text-xs font-semibold">Salary</th>
                      <th className="p-2.5 text-xs font-semibold">Apply</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs">
                    <tr className="border-b border-slate-700/50 hover:bg-white/5">
                      <td className="p-2.5 font-bold">Deloitte</td>
                      <td className="p-2.5 text-slate-400">Analytics Analyst · AI Consultant · BI Developer</td>
                      <td className="p-2.5 font-bold text-blue-400">₹8–14 LPA</td>
                      <td className="p-2.5">
                        <div className="flex gap-1.5 flex-wrap">
                          <a href="https://www2.deloitte.com/in/en/careers.html" target="_blank" rel="noreferrer" className="px-2 py-1 rounded border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors whitespace-nowrap">Portal ↗</a>
                        </div>
                      </td>
                    </tr>
                    <tr className="border-b border-slate-700/50 bg-white/[0.02] hover:bg-white/5">
                      <td className="p-2.5 font-bold">EY (GDS India)</td>
                      <td className="p-2.5 text-slate-400">Business Analyst · AI Consultant · Data Analyst</td>
                      <td className="p-2.5 font-bold text-blue-400">₹8–15 LPA</td>
                      <td className="p-2.5">
                        <div className="flex gap-1.5 flex-wrap">
                          <a href="https://www.ey.com/en_in/careers" target="_blank" rel="noreferrer" className="px-2 py-1 rounded border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors whitespace-nowrap">Portal ↗</a>
                        </div>
                      </td>
                    </tr>
                    <tr className="border-b border-slate-700/50 hover:bg-white/5">
                      <td className="p-2.5 font-bold">Freshworks</td>
                      <td className="p-2.5 text-slate-400">AI Product Analyst · Customer Success Manager</td>
                      <td className="p-2.5 font-bold text-blue-400">₹10–18 LPA</td>
                      <td className="p-2.5">
                        <div className="flex gap-1.5 flex-wrap">
                          <a href="https://www.freshworks.com/company/careers/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors whitespace-nowrap">Portal ↗</a>
                        </div>
                      </td>
                    </tr>
                    <tr className="border-b border-slate-700/50 bg-white/[0.02] hover:bg-white/5">
                      <td className="p-2.5 font-bold">Zoho</td>
                      <td className="p-2.5 text-slate-400">AI Product Analyst · Customer Success (AI)</td>
                      <td className="p-2.5 font-bold text-blue-400">₹8–16 LPA</td>
                      <td className="p-2.5">
                        <div className="flex gap-1.5 flex-wrap">
                          <a href="https://careers.zohocorp.com/" target="_blank" rel="noreferrer" className="px-2 py-1 rounded border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors whitespace-nowrap">Portal ↗</a>
                        </div>
                      </td>
                    </tr>
                    <tr className="hover:bg-white/5">
                      <td className="p-2.5 font-bold">Google (gTech)</td>
                      <td className="p-2.5 text-slate-400">Customer Success Manager (AI) · Solutions Consultant</td>
                      <td className="p-2.5 font-bold text-blue-400">₹12–22 LPA</td>
                      <td className="p-2.5">
                        <div className="flex gap-1.5 flex-wrap">
                          <a href="https://careers.google.com/jobs/results/?q=customer+success+manager&location=Bengaluru" target="_blank" rel="noreferrer" className="px-2 py-1 rounded border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors whitespace-nowrap">Search ↗</a>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="text-[15px] font-bold mt-7 mb-3">🔍 Job Board Quick Links</div>
              <div className="flex flex-wrap gap-2 mb-7">
                <a href="https://www.linkedin.com/jobs/search/?keywords=AI+Business+Analyst&location=Bengaluru" target="_blank" rel="noreferrer" className="text-xs px-3 py-1.5 rounded-lg border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors flex items-center gap-1.5">LinkedIn — AI Business Analyst <ExternalLink size={12} /></a>
                <a href="https://www.naukri.com/genai-analyst-jobs-in-bangalore" target="_blank" rel="noreferrer" className="text-xs px-3 py-1.5 rounded-lg border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors flex items-center gap-1.5">Naukri — GenAI Analyst <ExternalLink size={12} /></a>
                <a href="https://www.glassdoor.co.in/Job/bengaluru-prompt-engineer-jobs-SRCH_IL.0,9_IC2940938_KO10,25.htm" target="_blank" rel="noreferrer" className="text-xs px-3 py-1.5 rounded-lg border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors flex items-center gap-1.5">Glassdoor — Prompt Engineer <ExternalLink size={12} /></a>
                <a href="https://careers.google.com/jobs/results/?location=India&q=AI+customer+success" target="_blank" rel="noreferrer" className="text-xs px-3 py-1.5 rounded-lg border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors flex items-center gap-1.5">Google Careers <ExternalLink size={12} /></a>
                <a href="https://wellfound.com/jobs?role=ai-ml-engineer&location=Bangalore%2C+India" target="_blank" rel="noreferrer" className="text-xs px-3 py-1.5 rounded-lg border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors flex items-center gap-1.5">Wellfound — AI Startups <ExternalLink size={12} /></a>
              </div>

              <div className="bg-gradient-to-br from-blue-700/15 to-sky-500/10 border border-blue-700/30 rounded-xl p-4 md:p-5 text-center mt-7">
                <p className="text-blue-300 text-sm italic leading-relaxed">"Your B.Com degree is not a disadvantage. It is your moat.<br className="hidden md:block" />No one else in the room can explain a P&L <em>and</em> build an AI agent."</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Toast */}
      <div className={`fixed bottom-5 right-5 bg-[#1E3A5F] border border-blue-500 text-blue-300 px-4 py-2 rounded-lg text-sm transition-all duration-300 z-50 pointer-events-none ${toastMsg ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        {toastMsg}
      </div>
    </div>
  );
}

function TaskItem({ task, isChecked, color, onToggle }: { task: any, isChecked: boolean, color: string, onToggle: () => void }) {
  const [showTip, setShowTip] = useState(false);
  const [showRes, setShowRes] = useState(false);

  return (
    <div className={`flex items-start gap-3 p-3 border-b border-white/5 transition-opacity duration-200 last:border-none ${isChecked ? 'opacity-50' : ''}`}>
      <button 
        onClick={onToggle}
        className={`w-5 h-5 rounded flex-shrink-0 mt-0.5 cursor-pointer border-2 flex items-center justify-center transition-all duration-200`}
        style={{ borderColor: isChecked ? 'transparent' : color, backgroundColor: isChecked ? color : 'transparent' }}
      >
        {isChecked && <span className="text-white text-[11px] font-bold">✓</span>}
      </button>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className={`text-sm font-semibold ${isChecked ? 'line-through text-slate-500' : ''}`}>{task.title}</span>
          {task.badge && <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-violet-500 text-violet-400 bg-violet-600/10">🏅 Badge</span>}
        </div>
        <div className="text-xs text-slate-400 mt-1 leading-relaxed">{task.desc}</div>
        
        {showTip && (
          <div className="mt-2 p-2 rounded-lg text-xs leading-relaxed text-slate-300" style={{ backgroundColor: `${color}18`, border: `1px solid ${color}44` }}>
            💡 {task.tip}
          </div>
        )}
        
        {showRes && task.resources && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {task.resources.map((r: any, i: number) => (
              <a key={i} href={r.u} target="_blank" rel="noreferrer" className="text-[11px] px-2 py-1 rounded-md border border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors flex items-center gap-1">
                <ExternalLink size={10} /> {r.l}
              </a>
            ))}
          </div>
        )}
      </div>
      <div className="flex gap-1 flex-shrink-0 mt-0.5">
        <a href={task.url} target="_blank" rel="noreferrer" className="p-1 rounded-md border border-slate-700 text-slate-400 hover:border-slate-400 hover:text-slate-100 transition-colors" title="Open Link">
          <ExternalLink size={14} />
        </a>
        <button onClick={() => setShowTip(!showTip)} className="p-1 rounded-md border text-slate-400 hover:text-slate-100 transition-colors" style={{ borderColor: `${color}44`, color: showTip ? color : undefined }} title="Show Tip">
          <Lightbulb size={14} />
        </button>
        {task.resources && (
          <button onClick={() => setShowRes(!showRes)} className="p-1 rounded-md border border-slate-700 text-slate-400 hover:border-slate-400 hover:text-slate-100 transition-colors" title="Show Resources">
            <Paperclip size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
