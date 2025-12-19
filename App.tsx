
import React, { useState, useMemo } from 'react';
import { 
  Terminal, 
  Briefcase, 
  Layers, 
  Search, 
  ExternalLink, 
  FileText, 
  Image as ImageIcon, 
  Link as LinkIcon, 
  PlayCircle,
  ChevronRight,
  Presentation,
  LayoutDashboard,
  Filter,
  X
} from 'lucide-react';
import { DATA, KEY_CONCEPTS } from './constants';
import { Section, ResourceType, Resource } from './types';

// Helper component for Icon selection
const IconRenderer = ({ name, size = 20, className = "" }: { name: string, size?: number, className?: string }) => {
  switch (name) {
    case 'Terminal': return <Terminal size={size} className={className} />;
    case 'Briefcase': return <Briefcase size={size} className={className} />;
    case 'Layers': return <Layers size={size} className={className} />;
    case 'Search': return <Search size={size} className={className} />;
    default: return <Terminal size={size} className={className} />;
  }
};

const ResourceIcon = ({ type }: { type: ResourceType }) => {
  switch (type) {
    case ResourceType.PDF: return <FileText size={16} className="text-red-500" />;
    case ResourceType.IMAGE: return <ImageIcon size={16} className="text-blue-500" />;
    case ResourceType.VIDEO: return <PlayCircle size={16} className="text-purple-500" />;
    case ResourceType.WEBLOC: return <LinkIcon size={16} className="text-orange-500" />;
    default: return <ExternalLink size={16} className="text-gray-400" />;
  }
};

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState<string>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [isPresentationMode, setIsPresentationMode] = useState(false);

  const MEETING_DATE = "20/12/2025";

  const filteredData = useMemo(() => {
    if (!searchQuery) return DATA;
    return DATA.map(section => ({
      ...section,
      subsections: section.subsections.map(sub => ({
        ...sub,
        resources: sub.resources.filter(res => 
          res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          res.description?.toLowerCase().includes(searchQuery.toLowerCase())
        )
      })).filter(sub => sub.resources.length > 0)
    })).filter(section => section.subsections.length > 0);
  }, [searchQuery]);

  const activeSection = DATA.find(s => s.id === activeSectionId);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isPresentationMode ? 'bg-white text-slate-900' : 'bg-slate-50 text-slate-900'}`}>
      {/* Sidebar */}
      {!isPresentationMode && (
        <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-slate-200 z-10 flex flex-col">
          <div className="p-6">
            <h1 className="text-xl font-bold tracking-tight text-indigo-600">NLLB Product</h1>
            <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest font-semibold">Intelligence Dash</p>
          </div>

          <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
            <button
              onClick={() => setActiveSectionId('overview')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                activeSectionId === 'overview' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <LayoutDashboard size={18} />
              Strategic Overview
            </button>
            <div className="pt-4 pb-2">
              <span className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Resources</span>
            </div>
            {DATA.map(section => (
              <button
                key={section.id}
                onClick={() => setActiveSectionId(section.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeSectionId === section.id ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <IconRenderer name={section.icon} size={18} />
                {section.title}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-100">
            <button 
              onClick={() => setIsPresentationMode(true)}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm"
            >
              <Presentation size={18} />
              Presentation Mode
            </button>
          </div>
        </aside>
      )}

      {/* Main Content */}
      <main className={`${isPresentationMode ? 'w-full' : 'ml-64'} transition-all duration-300 p-8`}>
        {isPresentationMode && (
          <button 
            onClick={() => setIsPresentationMode(false)}
            className="fixed top-8 right-8 bg-slate-100 hover:bg-slate-200 text-slate-600 p-3 rounded-full z-20 shadow-md transition-all flex items-center justify-center"
            title="Exit Presentation"
          >
            <X size={24} />
          </button>
        )}

        <div className={`max-w-6xl mx-auto space-y-8 pb-20 ${isPresentationMode ? 'mt-12' : ''}`}>
          
          {/* Section Header */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className={`font-extrabold tracking-tight ${isPresentationMode ? 'text-5xl text-slate-900 mb-2' : 'text-3xl text-slate-900'}`}>
                {activeSectionId === 'overview' ? 'Strategic Overview' : activeSection?.title}
              </h2>
              <p className={`mt-2 font-medium ${isPresentationMode ? 'text-2xl text-slate-500' : 'text-slate-500'}`}>
                Product Strategy Meeting — {MEETING_DATE}
              </p>
            </div>
            {!isPresentationMode && (
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
                <input 
                  type="text"
                  placeholder="Filter resources..."
                  className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-full text-sm w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            )}
          </header>

          {/* Dynamic Content Rendering */}
          {activeSectionId === 'overview' ? (
            <div className="space-y-16">
              {/* Key Concepts Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {KEY_CONCEPTS.map((item, idx) => (
                  <div key={idx} className={`${isPresentationMode ? 'bg-white border-slate-100 shadow-2xl scale-110 p-10' : 'bg-white border-slate-200 shadow-sm p-6'} rounded-3xl border flex flex-col items-center text-center group transition-all duration-500`}>
                    <span className={`text-[10px] font-bold uppercase tracking-widest mb-4 px-3 py-1 rounded-full ${item.color} text-white shadow-sm`}>
                      {item.role}
                    </span>
                    <h3 className={`font-black ${isPresentationMode ? 'text-3xl' : 'text-2xl'} text-slate-800`}>{item.concept}</h3>
                  </div>
                ))}
              </div>

              {/* Strategy Highlights */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className={`col-span-2 ${isPresentationMode ? 'bg-white border-slate-200 shadow-xl p-12' : 'bg-white border-slate-200 shadow-sm p-8'} rounded-3xl border`}>
                  <h4 className={`font-bold mb-8 flex items-center gap-3 ${isPresentationMode ? 'text-2xl' : 'text-xl'}`}>
                    <Terminal className="text-indigo-600" size={isPresentationMode ? 28 : 24} />
                    Core Product DNA
                  </h4>
                  <ul className={`space-y-6 ${isPresentationMode ? 'text-xl leading-relaxed' : 'text-base'}`}>
                    {[
                      'Agentic Intelligence: Moving from prompts to autonomous workflows (TARS/ExpressAI).',
                      'High-Fidelity Context: Proprietary data extraction is our primary competitive moat.',
                      'Human-in-the-Loop: Feedback loops as the "Secret Sauce" for validation.',
                      'Omnichannel Distribution: Leveraging newsletters and reports as growth flywheels.'
                    ].map((text, i) => (
                      <li key={i} className="flex gap-4">
                        <div className="h-3 w-3 rounded-full bg-indigo-500 mt-2.5 shrink-0 shadow-sm"></div>
                        <span className="text-slate-600 font-medium">{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`${isPresentationMode ? 'bg-indigo-50/50 border-indigo-200 shadow-xl p-12' : 'bg-indigo-50 border-indigo-100 p-8'} rounded-3xl border`}>
                  <h4 className={`font-bold mb-8 text-indigo-900 ${isPresentationMode ? 'text-2xl' : 'text-xl'}`}>Today's Objectives</h4>
                  <ul className={`space-y-6 ${isPresentationMode ? 'text-lg' : 'text-sm'}`}>
                    {[
                      'Align on Jan 2025 Tech Stack priorities',
                      'Review OpenEvidence vs UpToDate monetization',
                      'Finalize Roadmap for "Key Moments" & KYC',
                      'Audit Evaluation Protocols (NLLB)'
                    ].map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="bg-indigo-600 text-white rounded-full p-1 shadow-sm shrink-0"><ChevronRight size={14} /></div>
                        <span className="font-bold text-indigo-950">{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-16">
              {filteredData.find(s => s.id === activeSectionId)?.subsections.map((sub, idx) => (
                <section key={idx} className="space-y-6">
                  <h3 className={`font-black uppercase tracking-tighter border-l-8 border-indigo-600 pl-6 ${isPresentationMode ? 'text-3xl' : 'text-xl text-slate-800'}`}>
                    {sub.title}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sub.resources.map((res, resIdx) => (
                      <a 
                        key={resIdx}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${isPresentationMode ? 'bg-white border-slate-200 shadow-lg hover:shadow-2xl hover:-translate-y-1' : 'bg-white border-slate-200 shadow-sm'} p-6 rounded-2xl border hover:border-indigo-400 transition-all duration-300 group relative block`}
                      >
                        <div className="flex justify-between items-start mb-4">
                          <ResourceIcon type={res.type} />
                          <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 border border-slate-200`}>
                            {res.type}
                          </span>
                        </div>
                        <h4 className={`font-bold leading-tight group-hover:text-indigo-600 transition-colors ${isPresentationMode ? 'text-lg' : 'text-base text-slate-800'}`}>
                          {res.title}
                        </h4>
                        {res.description && (
                          <p className={`mt-3 text-sm line-clamp-2 text-slate-500 font-medium`}>
                            {res.description}
                          </p>
                        )}
                        <div className="mt-4 flex items-center gap-1 text-[10px] font-bold text-indigo-600 opacity-0 group-hover:opacity-100 transition-all">
                          <ExternalLink size={12} />
                          OPEN RESOURCE
                        </div>
                      </a>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* Footer Tips */}
          <div className={`mt-24 p-8 rounded-3xl border-2 border-dashed flex items-center justify-between transition-all ${isPresentationMode ? 'bg-slate-50 border-slate-300' : 'bg-slate-100/30 border-slate-200'}`}>
            <div className="flex items-center gap-6">
              <div className="p-4 bg-yellow-400/20 text-yellow-600 rounded-2xl shadow-inner">
                <Search size={28} />
              </div>
              <div>
                <p className={`font-black tracking-tight ${isPresentationMode ? 'text-xl' : 'text-lg'}`}>Research Intelligence</p>
                <p className="text-sm font-medium text-slate-500 mt-1">"Depth comes from advanced operators and academic cross-referencing."</p>
              </div>
            </div>
            <a 
              href="https://www.dropbox.com/scl/fi/49wp6oc3y7ctgjlmtqx1c/GoogleSearchTips.pdf?rlkey=ej0yfxl6einnecxltmtt1o8kr&dl=0"
              target="_blank"
              className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-lg flex items-center gap-2"
            >
              Master Search Tips <ExternalLink size={16} />
            </a>
          </div>

        </div>
      </main>
    </div>
  );
}
