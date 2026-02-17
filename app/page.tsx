"use client"
import { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { 
  Plane, Building2, TrendingUp, Users, Play, Clock, 
  ChevronRight, ChevronLeft, Download, 
  MapPin, Calendar, Award, ShieldCheck, DollarSign
} from 'lucide-react';

const App = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const brandBlue = "#0000FF";
  const brandDark = "#000033";
  const brandNavy = "#000080"; 
  
  // High-quality SVG Logos
  const nitxLogoColor = "https://nitx.io/logos/nitx-logo.svg";
  const nitxLogoWhite = "https://nitx.io/logos/nitx-logo-white.svg";

  // Data Constants from PDF
  const stats = [
    { label: "Total Plays", value: "372,960", icon: <Play className="w-5 h-5" /> },
    { label: "High-Value Impressions", value: "264,000+", icon: <Users className="w-5 h-5" /> },
    { label: "Added Media Value", value: "30%", icon: <TrendingUp className="w-5 h-5" /> },
    { label: "Cost Per Play", value: "SAR 0.27", icon: <DollarSign className="w-5 h-5" /> }
  ];

  const networkData = [
    { name: 'Airport VIP', value: 68109, color: brandBlue },
    { name: 'Commercial Towers', value: 196000, color: brandNavy } 
  ];

  const benchmarkData = [
    { name: 'Your CPI', value: 0.38 },
    { name: 'Market Avg (Min)', value: 0.45 },
    { name: 'Market Avg (Max)', value: 0.60 },
  ];

  const slides = [
    // 0: COVER - RESTORED TO PROFESSIONAL DARK THEME
    <div className="flex flex-col items-center justify-center h-full text-white bg-gradient-to-br from-[#000033] via-[#0000FF] to-[#000088] p-6 md:p-12 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 md:w-64 md:h-64 bg-black/20 rounded-full -ml-10 -mb-10 blur-2xl"></div>
        
        <div className="z-10 bg-white/10 backdrop-blur-md p-4 md:p-6 rounded-2xl border border-white/20 mb-8 md:mb-12 shadow-2xl">
            <img src={nitxLogoWhite} alt="NITX Logo" className="h-10 md:h-16 object-contain" />
        </div>
        
        <div className="z-10 space-y-2 md:space-y-4">
            <h2 className="text-lg md:text-2xl font-light tracking-widest uppercase opacity-80">Post-Campaign Analysis</h2>
            <h1 className="text-4xl md:text-7xl font-bold tracking-tighter mb-2 md:mb-4">HABOOB x NITX</h1>
            <div className="w-16 md:w-24 h-1.5 md:h-2 bg-white mx-auto mb-4 md:mb-8 rounded-full"></div>
            <p className="text-xl md:text-3xl font-medium max-w-2xl mx-auto leading-tight">
                Premium Airport & Commercial Towers Network Report
            </p>
        </div>

        <div className="z-10 mt-10 md:mt-20 flex flex-col md:flex-row gap-4 md:gap-8 text-xs md:text-sm font-semibold uppercase tracking-widest bg-black/20 backdrop-blur-md px-6 md:px-8 py-4 rounded-2xl md:rounded-full border border-white/20">
            <div className="flex items-center gap-2 text-blue-100 justify-center"><MapPin className="w-4 h-4" /> Riyadh, KSA</div>
            <div className="flex items-center gap-2 text-blue-100 justify-center"><Calendar className="w-4 h-4" /> 14 Days Duration</div>
            <div className="flex items-center gap-2 font-bold text-white justify-center">FEBRUARY 2026</div>
        </div>
    </div>,

    // 1: PERFORMANCE SUMMARY
    <div className="p-6 md:p-12 flex flex-col h-full bg-slate-50 overflow-y-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 md:mb-12 border-b-4 border-[#0000FF] pb-4 md:pb-6 gap-4">
            <div>
                <h3 className="text-[#0000FF] font-bold text-lg md:text-xl uppercase tracking-widest">Section 01</h3>
                <h2 className="text-3xl md:text-5xl font-black text-slate-900">Campaign Performance</h2>
            </div>
            <img src={nitxLogoColor} alt="NITX" className="h-8 md:h-10 self-end md:self-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-12">
            {stats.map((s, idx) => (
                <div key={idx} className="bg-white p-6 md:p-8 rounded-3xl shadow-lg border-b-8 border-[#0000FF] group hover:-translate-y-2 transition-transform">
                    <div className="bg-blue-100 text-[#0000FF] w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center mb-4 md:mb-6">
                        {s.icon}
                    </div>
                    <p className="text-slate-500 font-bold text-xs md:text-sm uppercase mb-1">{s.label}</p>
                    <p className="text-2xl md:text-4xl font-black text-slate-900">{s.value}</p>
                </div>
            ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 flex-grow">
            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-xl">
                <h4 className="text-lg md:text-xl font-bold mb-4 md:mb-6 flex items-center gap-2">
                    <Clock className="text-[#0000FF]" /> Ad Delivery Loop
                </h4>
                <div className="space-y-4 md:space-y-6">
                    <div className="flex items-center justify-between bg-slate-50 p-4 md:p-6 rounded-2xl">
                        <span className="font-bold text-slate-600 text-sm md:text-base">Hourly Delivery</span>
                        <span className="text-lg md:text-2xl font-black text-[#0000FF]">60 Plays / Hour</span>
                    </div>
                    <div className="flex items-center justify-between bg-slate-50 p-4 md:p-6 rounded-2xl">
                        <span className="font-bold text-slate-600 text-sm md:text-base">Daily Per Screen</span>
                        <span className="text-lg md:text-2xl font-black text-[#0000FF]">840 Plays</span>
                    </div>
                    <div className="flex items-center justify-between bg-blue-600 p-4 md:p-6 rounded-2xl text-white">
                        <span className="font-bold text-sm md:text-base">Total Daily Network Plays</span>
                        <span className="text-lg md:text-2xl font-black">26,640 Plays</span>
                    </div>
                </div>
            </div>
            <div className="bg-[#000033] p-6 md:p-8 rounded-3xl shadow-xl text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Award className="w-24 h-24 md:w-32 md:h-32" />
                </div>
                <h4 className="text-lg md:text-xl font-bold mb-4 md:mb-6">Executive Insight</h4>
                <p className="text-lg md:text-xl leading-relaxed text-blue-100 mb-6 md:mb-8 italic">
                    "Over 14 days, HABOOB achieved sustained visibility across Riyadh's premium travel and corporate environments, delivering strong repetition and recall impact."
                </p>
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0000FF] rounded-full flex items-center justify-center font-bold text-sm md:text-base">NH</div>
                    <div>
                        <p className="font-bold text-sm md:text-base">Verified Performance</p>
                        <p className="text-xs md:text-sm opacity-60">NITX Campaign Auditor</p>
                    </div>
                </div>
            </div>
        </div>
    </div>,

    // 2: NETWORK & AUDIENCE
    <div className="p-6 md:p-12 flex flex-col h-full bg-white overflow-y-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 md:mb-12 border-b-4 border-[#0000FF] pb-4 md:pb-6 gap-4">
            <div>
                <h3 className="text-[#0000FF] font-bold text-lg md:text-xl uppercase tracking-widest">Section 02</h3>
                <h2 className="text-3xl md:text-5xl font-black text-slate-900">Network Reach</h2>
            </div>
            <img src={nitxLogoColor} alt="NITX" className="h-8 md:h-10 self-end md:self-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center pb-8">
            <div className="space-y-6 md:space-y-8">
                <div className="p-6 md:p-8 rounded-3xl border-2 border-slate-100 hover:border-[#0000FF] transition-colors">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-blue-50 text-[#0000FF] rounded-xl"><Plane /></div>
                        <h4 className="text-xl md:text-2xl font-bold">Airport VIP Network</h4>
                    </div>
                    <p className="text-slate-600 mb-4 text-sm md:text-base">23 Premium Digital Screens across Flynas (T5) and Hayyak Lounges (T3 & Domestic).</p>
                    <div className="flex gap-4">
                        <div className="bg-slate-900 text-white px-4 py-2 rounded-lg font-bold text-sm md:text-base">68,109 Travelers</div>
                    </div>
                </div>

                <div className="p-6 md:p-8 rounded-3xl border-2 border-slate-100 hover:border-[#0000FF] transition-colors">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-blue-50 text-[#0000FF] rounded-xl"><Building2 /></div>
                        <h4 className="text-xl md:text-2xl font-bold">Grade A Corporate Towers</h4>
                    </div>
                    <p className="text-slate-600 mb-4 text-sm md:text-base">Al Raidah, Faseelah, Moon, Tamkeen Towers and Laysen Valley Network.</p>
                    <div className="flex gap-4">
                        <div className="bg-slate-900 text-white px-4 py-2 rounded-lg font-bold text-sm md:text-base">196,000 Exposures</div>
                    </div>
                </div>
            </div>

            <div className="h-64 md:h-80 lg:h-[400px] bg-slate-50 rounded-3xl p-6 md:p-10 flex flex-col relative overflow-hidden">
                <h4 className="font-bold text-slate-400 uppercase text-center mb-2 tracking-widest text-xs md:text-sm">Impression Distribution</h4>
                <div className="flex-grow w-full h-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={networkData}
                                cx="50%"
                                cy="50%"
                                innerRadius="60%"
                                outerRadius="85%"
                                paddingAngle={8}
                                dataKey="value"
                                stroke="none"
                            >
                                {networkData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip 
                              contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-6 md:gap-12 mt-4 flex-wrap">
                    {networkData.map((d, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <div className="w-3 h-3 md:w-4 md:h-4 rounded-full" style={{backgroundColor: d.color}}></div>
                            <span className="text-xs md:text-sm font-black text-slate-600 uppercase tracking-tighter">{d.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>,

    // 3: ROI & FINANCIALS
    <div className="p-6 md:p-12 flex flex-col h-full bg-slate-900 text-white overflow-y-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 md:mb-12 border-b-4 border-[#0000FF] pb-4 md:pb-6 gap-4">
            <div>
                <h3 className="text-[#0000FF] font-bold text-lg md:text-xl uppercase tracking-widest">Section 03</h3>
                <h2 className="text-3xl md:text-5xl font-black">Financial Performance</h2>
            </div>
            <img src={nitxLogoWhite} alt="NITX" className="h-8 md:h-10 self-end md:self-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-12">
            <div className="bg-white/5 p-6 md:p-8 rounded-3xl border border-white/10">
                <p className="text-blue-400 font-bold text-xs md:text-sm uppercase mb-2">Campaign Investment</p>
                <p className="text-3xl md:text-5xl font-black">SAR 100K</p>
            </div>
            <div className="bg-white/5 p-6 md:p-8 rounded-3xl border border-white/10">
                <p className="text-blue-400 font-bold text-xs md:text-sm uppercase mb-2">Market Media Value</p>
                <p className="text-3xl md:text-5xl font-black">SAR 132K</p>
            </div>
            <div className="bg-[#0000FF] p-6 md:p-8 rounded-3xl shadow-[0_0_30px_rgba(0,0,255,0.4)]">
                <p className="text-white/80 font-bold text-xs md:text-sm uppercase mb-2">Efficiency Surplus</p>
                <p className="text-3xl md:text-5xl font-black">+30% Value</p>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 flex-grow pb-8">
            <div>
                <h4 className="text-xl md:text-2xl font-bold mb-4 md:mb-8">Cost Efficiency vs Benchmarks</h4>
                <div className="h-48 md:h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={benchmarkData} layout="vertical">
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" stroke="#fff" width={120} fontSize={12} />
                            <Tooltip 
                                contentStyle={{backgroundColor: '#1e293b', border: 'none', borderRadius: '8px'}}
                                itemStyle={{color: '#fff'}}
                            />
                            <Bar dataKey="value" radius={[0, 10, 10, 0]}>
                                {benchmarkData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={index === 0 ? brandBlue : '#444'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <p className="text-slate-400 text-xs md:text-sm mt-4 italic">
                    *Based on premium indoor media benchmarks of SAR 0.45 - 0.60 per impression.
                </p>
            </div>
            
            <div className="space-y-4">
                <div className="bg-white/5 p-4 md:p-6 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-3 md:gap-4">
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center"><ShieldCheck /></div>
                        <span className="font-bold text-sm md:text-base">Cost Per Play (CPP)</span>
                    </div>
                    <span className="text-lg md:text-xl font-black text-[#0000FF]">SAR 0.27</span>
                </div>
                <div className="bg-white/5 p-4 md:p-6 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-3 md:gap-4">
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center"><ShieldCheck /></div>
                        <span className="font-bold text-sm md:text-base">Cost Per Impression (CPI)</span>
                    </div>
                    <span className="text-lg md:text-xl font-black text-[#0000FF]">SAR 0.38</span>
                </div>
                <div className="bg-white/10 p-6 md:p-8 rounded-3xl mt-4 md:mt-6 border-l-8 border-[#0000FF]">
                    <h5 className="font-bold text-blue-400 mb-2 text-sm md:text-base">Campaign ROI Summary</h5>
                    <p className="text-base md:text-lg leading-relaxed">
                        With an investment of SAR 100,000, NITX delivered verified plays at a cost 15-35% lower than standard indoor media benchmarks.
                    </p>
                </div>
            </div>
        </div>
    </div>,

    // 4: VISUAL PROOF (GALLERY)
    <div className="p-6 md:p-12 flex flex-col h-full bg-slate-50 overflow-y-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 md:mb-12 border-b-4 border-[#0000FF] pb-4 md:pb-6 shrink-0 gap-4">
            <div>
                <h3 className="text-[#0000FF] font-bold text-lg md:text-xl uppercase tracking-widest">Section 04</h3>
                <h2 className="text-3xl md:text-5xl font-black text-slate-900">Proof of Play</h2>
            </div>
            <img src={nitxLogoColor} alt="NITX" className="h-8 md:h-10 self-end md:self-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 pb-8">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border-4 border-white group relative">
                <img src="https://cdn-new.nitx.app/space-625/cc6f285fe852c2473ad0e4160d7a518c.webp" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Airport Lounge T3" />
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white text-[10px] font-black uppercase tracking-widest">AIRPORT LOUNGE T3</div>
            </div>

            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border-4 border-white group relative bg-black">
                <video 
                    src="https://cdn-new.nitx.app/space-625/4765425d35f81412d3ca0d557dfa0384.mp4" 
                    className="w-full h-full object-cover" 
                    autoPlay 
                    muted 
                    loop 
                    playsInline 
                 />
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white text-[10px] font-black uppercase tracking-widest">HAYYAK VIP ENTRANCE</div>
            </div>

            {/* Replaced NITX Branding with Crest/Accreditation Image */}
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border-4 border-white group relative bg-white flex items-center justify-center p-6">
                <img 
                  src="https://www.crest-approved.org/wp-content/uploads/ultimatemember/1255/stream_photo_255c3253_db7a6f3bcf734e1040a2f9202d5f027c0a1f6cd8.jpg" 
                  alt="Accreditation" 
                  className="w-full h-full object-contain" 
                />
            </div>

            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border-4 border-white group relative">
                <img src="https://cdn-new.nitx.app/space-625/caec8c9dd01f11596f2288b0e1f559e3.webp" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Elevator Screen" />
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white text-[10px] font-black uppercase tracking-widest">COMMERCIAL TOWER ELEVATOR</div>
            </div>

            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border-4 border-white group relative">
                <video 
                    src="https://cdn-new.nitx.app/space-625/57f6a1636dfb3fb5b02138838257003c.mp4" 
                    className="w-full h-full object-cover" 
                    autoPlay 
                    muted 
                    loop 
                    playsInline 
                />
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white text-[10px] font-black uppercase tracking-widest">CAMPAIGN CREATIVE</div>
            </div>

            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border-4 border-[#0000FF] bg-blue-600 flex items-center justify-center text-white p-8 text-center group">
                <div>
                    <h5 className="font-black text-xl md:text-2xl mb-2 italic">Repetition Impact</h5>
                    <p className="text-xs md:text-sm font-medium opacity-80 uppercase tracking-tighter">2.5-3X Avg Exposure Per Individual</p>
                </div>
            </div>
        </div>
        
        <div className="mt-auto p-4 md:p-8 bg-white rounded-3xl border-2 border-dashed border-slate-200 text-center">
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs md:text-sm mb-2 md:mb-4">Verification Status</p>
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 md:px-6 md:py-2 rounded-full font-bold text-sm md:text-base">
                <ShieldCheck className="w-4 h-4 md:w-5 md:h-5" /> 100% Verified Play Log Delivery
            </div>
        </div>
    </div>
  ];

  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setActiveSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <div className="min-h-screen bg-black flex flex-col font-sans selection:bg-[#0000FF] selection:text-white">
      {/* Top Navbar */}
      <nav className="min-h-16 h-auto py-3 bg-[#000033] border-b border-white/10 flex flex-wrap items-center justify-between px-4 md:px-6 shrink-0 z-50 gap-4">
        <div className="flex items-center gap-3">
          <img src={nitxLogoWhite} alt="Logo" className="h-5 md:h-6" />
          <div className="h-6 w-px bg-white/20 mx-2"></div>
          <span className="text-white font-bold tracking-tight text-xs md:text-sm">HABOOB <span className="text-blue-500 uppercase ml-1">Post-Report</span></span>
        </div>
        
        <div className="flex items-center gap-4 md:gap-6 ml-auto">
          <div className="hidden md:flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-white/60 text-[10px] uppercase font-bold tracking-widest">Live Auditor Data</span>
          </div>
          <button className="flex items-center gap-2 bg-[#0000FF] hover:bg-blue-700 text-white px-3 py-1.5 md:px-4 md:py-1.5 rounded-lg text-[10px] md:text-xs font-bold transition-colors">
            <Download className="w-3 h-3 md:w-3.5 md:h-3.5" /> <span className="hidden sm:inline">PDF EXPORT</span><span className="sm:hidden">PDF</span>
          </button>
        </div>
      </nav>

      {/* Slide Container */}
      <div className="flex-grow flex flex-col md:flex-row relative group overflow-hidden">
        <button 
          onClick={prevSlide}
          className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 z-40 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white p-2 md:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all border border-white/10"
        >
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
        </button>
        
        <button 
          onClick={nextSlide}
          className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 z-40 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white p-2 md:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all border border-white/10"
        >
          <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
        </button>

        <main className="flex-grow w-full max-w-6xl mx-auto my-4 md:my-12 bg-white rounded-2xl md:rounded-[40px] shadow-[0_0_100px_rgba(0,0,255,0.2)] overflow-hidden">
          {slides[activeSlide]}
        </main>

        <div className="flex md:absolute bottom-4 left-1/2 md:-translate-x-1/2 justify-center gap-2 md:gap-3 z-40 pb-4 md:pb-0">
          <button 
             onClick={prevSlide}
             className="md:hidden bg-white/10 text-white p-2 rounded-full mr-4"
          >
             <ChevronLeft className="w-4 h-4" />
          </button>
          
          {slides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setActiveSlide(i)}
              className={`h-1.5 transition-all duration-300 rounded-full ${activeSlide === i ? 'w-8 md:w-12 bg-[#0000FF]' : 'w-3 md:w-4 bg-white/30 hover:bg-white/50'}`}
            />
          ))}

          <button 
             onClick={nextSlide}
             className="md:hidden bg-white/10 text-white p-2 rounded-full ml-4"
          >
             <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="min-h-12 h-auto py-4 bg-[#000033] border-t border-white/10 flex flex-col md:flex-row items-center justify-between px-6 text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold shrink-0 gap-2 text-center md:text-left">
        <div>©️ 2026 NITX Ad platform</div>
        <div className="flex flex-col md:flex-row gap-2 md:gap-8">
          <span>Riyadh Office: Olaya St.</span>
          <span className="text-blue-500">Strictly Confidential</span>
        </div>
      </footer>
    </div>
  );
};

export default App;