
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ContentItem, AuthenticityLevel, DashboardStats } from './types';
import { geminiService } from './services/geminiService';
import { FeedItem } from './components/FeedItem';
import { AnalysisReport } from './components/AnalysisReport';
import { ShieldIcon } from './components/ShieldIcon';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// --- MOCK DATA ---
const INITIAL_FEED: ContentItem[] = [
  {
    id: '1',
    type: 'text',
    content: 'Breaking: Scientists have discovered a way to double human lifespan using common kitchen ingredients. The global elite are trying to suppress this information. #Health #Secret',
    author: 'TruthSeeker2025',
    timestamp: '2 mins ago',
    avatar: 'https://picsum.photos/seed/user1/100/100',
  },
  {
    id: '2',
    type: 'image',
    content: 'https://picsum.photos/seed/misinfo/800/450',
    author: 'NewsPulse',
    timestamp: '15 mins ago',
    avatar: 'https://picsum.photos/seed/user2/100/100',
  },
  {
    id: '3',
    type: 'text',
    content: 'NASA confirms that a giant asteroid will pass within 5,000 miles of Earth next Tuesday. Emergency protocols are being activated in major cities worldwide.',
    author: 'AstroWatch',
    timestamp: '1 hour ago',
    avatar: 'https://picsum.photos/seed/user3/100/100',
  },
  {
    id: '4',
    type: 'link',
    content: 'https://verified-news.org/climate-report-2025',
    author: 'ClimateAction',
    timestamp: '3 hours ago',
    avatar: 'https://picsum.photos/seed/user4/100/100',
  }
];

const MOCK_STATS: DashboardStats = {
  scannedCount: 1284,
  threatsNeutralized: 42,
  averageConfidence: 0.94,
  dailyTrend: [
    { day: 'Mon', count: 45 },
    { day: 'Tue', count: 52 },
    { day: 'Wed', count: 48 },
    { day: 'Thu', count: 61 },
    { day: 'Fri', count: 55 },
    { day: 'Sat', count: 32 },
    { day: 'Sun', count: 28 },
  ]
};

// --- COMPONENTS ---

const DashboardPage: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Security Overview</h1>
          <p className="text-slate-500 mt-1">Real-time protection stats for your browsing session.</p>
        </div>
        <div className="flex items-center space-x-2 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-lg">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-emerald-700 font-semibold text-sm">System Shield: ACTIVE</span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Content Scanned', value: MOCK_STATS.scannedCount, sub: '+12% from yesterday', color: 'indigo' },
          { label: 'Threats Blocked', value: MOCK_STATS.threatsNeutralized, sub: 'High risk detected', color: 'rose' },
          { label: 'Avg. Precision', value: `${Math.round(MOCK_STATS.averageConfidence * 100)}%`, sub: 'Based on 1.2k audits', color: 'emerald' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
            <p className={`text-4xl font-black text-slate-900 mt-2`}>{stat.value}</p>
            <p className="text-xs text-slate-400 mt-2 font-medium">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm h-[400px]">
          <h3 className="font-bold text-slate-800 mb-6">Threat Detection Trend</h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MOCK_STATS.dailyTrend}>
              <defs>
                <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                cursor={{ stroke: '#6366f1', strokeWidth: 2 }}
              />
              <Area type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Green-Check Extension</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Your browser is now being monitored by our digital shield. We analyze semantic structures, metadata, and fact-check claims across the web.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-xs font-medium text-slate-300">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                <span>Semantic Analysis Engine active</span>
              </div>
              <div className="flex items-center space-x-3 text-xs font-medium text-slate-300">
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                <span>Reverse Image Search integrated</span>
              </div>
              <div className="flex items-center space-x-3 text-xs font-medium text-slate-300">
                <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                <span>Google Maps Grounding enabled</span>
              </div>
            </div>
          </div>
          <button className="mt-8 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold py-3 px-6 rounded-xl transition-all">
            Configuration Settings
          </button>
        </div>
      </div>
    </div>
  );
};

const SimulatorPage: React.FC = () => {
  const [items, setItems] = useState<ContentItem[]>(INITIAL_FEED);
  const [selectedItem, setSelectedItem] = useState<ContentItem | null>(null);
  const [inputUrl, setInputUrl] = useState('');

  const handleAnalyze = async (id: string) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, isAnalyzing: true } : item));
    
    const target = items.find(i => i.id === id);
    if (!target) return;

    const result = await geminiService.analyzeContent(target.content, target.type);
    
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, isAnalyzing: false, verification: result } : item
    ));
  };

  const handleCustomAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl) return;

    const newItem: ContentItem = {
      id: Date.now().toString(),
      type: 'text',
      content: inputUrl,
      author: 'Manual Input',
      timestamp: 'Just now',
      avatar: 'https://picsum.photos/seed/manual/100/100',
      isAnalyzing: true
    };

    setItems(prev => [newItem, ...prev]);
    setInputUrl('');

    const result = await geminiService.analyzeContent(newItem.content, 'text');
    
    setItems(prev => prev.map(item => 
      item.id === newItem.id ? { ...item, isAnalyzing: false, verification: result } : item
    ));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom duration-500">
      <div className="bg-white p-1 rounded-2xl shadow-sm border border-slate-200 flex items-center overflow-hidden">
        <div className="pl-6 text-slate-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <form onSubmit={handleCustomAnalyze} className="flex-1 flex">
          <input 
            type="text" 
            placeholder="Paste a suspicious headline, URL, or claim here..."
            className="w-full py-4 px-4 focus:outline-none text-slate-700 font-medium"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
          />
          <button 
            type="submit"
            className="m-1 bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all active:scale-95"
          >
            Audit
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map(item => (
          <FeedItem 
            key={item.id} 
            item={item} 
            onAnalyze={handleAnalyze} 
            onViewDetails={setSelectedItem}
          />
        ))}
      </div>

      {selectedItem && (
        <AnalysisReport item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </div>
  );
};

// --- MAIN APP COMPONENT ---

const Navigation: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-md text-white px-2 py-2 rounded-full shadow-2xl z-40 flex items-center space-x-1 border border-white/10">
      <Link 
        to="/" 
        className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all ${
          isActive('/') ? 'bg-indigo-600 shadow-inner' : 'hover:bg-white/5'
        }`}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
        <span className="font-bold text-sm">Overview</span>
      </Link>
      <Link 
        to="/simulator" 
        className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all ${
          isActive('/simulator') ? 'bg-indigo-600 shadow-inner' : 'hover:bg-white/5'
        }`}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
        <span className="font-bold text-sm">Simulation</span>
      </Link>
    </nav>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 pb-32">
        {/* Header Branding */}
        <div className="bg-white border-b border-slate-200 sticky top-0 z-30 px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-slate-900 p-2 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="font-black text-xl text-slate-900 tracking-tighter">GREEN<span className="text-indigo-600">CHECK</span></span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Digital Shield v2.4</span>
              <div className="h-6 w-px bg-slate-200"></div>
              <button className="flex items-center space-x-2 group">
                <img src="https://picsum.photos/seed/admin/40/40" className="w-8 h-8 rounded-full border border-slate-200" alt="Avatar" />
                <span className="text-sm font-bold text-slate-700 group-hover:text-indigo-600 transition-colors">Admin Portal</span>
              </button>
            </div>
          </div>
        </div>

        <main className="max-w-7xl mx-auto px-6 py-10">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/simulator" element={<SimulatorPage />} />
          </Routes>
        </main>

        <Navigation />
      </div>
    </Router>
  );
};

export default App;
