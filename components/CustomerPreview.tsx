import React from 'react';
import { Shield, Search, CheckCircle2, Lock, CreditCard, LayoutDashboard, BarChart3, ArrowRight, Star, ScanLine, Facebook, Mail, Globe, Swords, TrendingUp, Copy, Award, Code2, Gift, Users, Quote, Zap } from 'lucide-react';

interface CustomerPreviewProps {
  activeNodeId: string;
  onNext: () => void;
}

const CustomerPreview: React.FC<CustomerPreviewProps> = ({ activeNodeId, onNext }) => {

  // Map nodes to visual stages
  const renderStage = () => {
    switch (activeNodeId) {
      case 'scanner':
        return (
          <div className="w-full max-w-4xl bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col">
            <nav className="h-16 border-b border-gray-100 flex items-center justify-between px-8 bg-white">
                <div className="flex items-center gap-2 text-indigo-600 font-bold text-lg">
                    <ScanLine className="w-6 h-6" /> ListingRanker
                </div>
                <div className="flex gap-6 text-sm font-medium text-slate-500">
                    <span>Platform</span>
                    <span>Case Studies</span>
                    <span>Login</span>
                </div>
            </nav>
            <div className="flex-1 flex flex-col items-center justify-center p-16 text-center bg-gradient-to-b from-white to-slate-50">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-white text-xs font-bold mb-8 shadow-lg hover:scale-105 transition-transform cursor-default">
                    <Star size={12} fill="#fbbf24" className="text-yellow-400" /> Trusted by 40,000+ Businesses Nationwide
                </div>
                <h1 className="text-5xl font-extrabold text-slate-900 mb-6 max-w-2xl leading-tight">
                    Enterprise-Grade Ranking Power. <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">Small Business Price.</span>
                </h1>
                <p className="text-slate-500 mb-8 max-w-xl mx-auto text-lg leading-relaxed">
                    The All-In-One Platform to manage Listings, Reviews, and Social Media. 
                    Scan 48+ directories instantly and fix errors that cost you revenue.
                </p>
                
                <div className="w-full max-w-lg bg-white p-2 rounded-xl shadow-xl border border-gray-200 flex gap-2 transform hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex-1 flex items-center px-4 gap-3">
                        <Globe className="text-indigo-400 w-5 h-5" />
                        <input 
                            type="text" 
                            placeholder="Enter your business domain..." 
                            className="w-full outline-none text-base text-slate-700 placeholder:text-slate-300"
                        />
                    </div>
                    <button 
                        onClick={onNext}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-lg font-bold text-sm transition-all shadow-md"
                    >
                        Run Free Scan
                    </button>
                </div>
                
                <div className="mt-8 flex items-center gap-6 text-sm font-medium text-slate-400">
                   <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-green-500"/> No Login Required</span>
                   <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-green-500"/> Instant Analysis</span>
                   <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-green-500"/> 48+ Directories</span>
                </div>
            </div>
          </div>
        );

      case 'landing':
        return (
          <div className="w-full max-w-4xl bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col">
             <nav className="h-16 border-b border-gray-100 flex items-center justify-between px-8 bg-white">
                <div className="flex items-center gap-2 text-indigo-600 font-bold text-lg">
                    <ScanLine className="w-6 h-6" /> ListingRanker
                </div>
                <button className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded text-sm font-bold">Sign In</button>
            </nav>
            <div className="flex-1 bg-slate-50 p-8">
                <div className="max-w-3xl mx-auto">
                    
                    {/* Testimonial Header */}
                    <div className="mb-6 flex justify-center">
                        <div className="bg-white border border-gray-200 rounded-full px-6 py-2 shadow-sm flex items-center gap-3">
                            <Quote size={14} className="text-indigo-400 rotate-180" />
                            <p className="text-xs font-medium text-slate-600 italic">
                                "Delivers like enterprise-level software, but is affordable like small-business software."
                            </p>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">– Graeme G, G2 Crowd</span>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900">Audit Results for <span className="text-indigo-600">yourbusiness.com</span></h2>
                                <p className="text-sm text-slate-500">We found inconsistencies across the network.</p>
                            </div>
                            <div className="text-right">
                                <div className="text-4xl font-black text-red-500 flex items-end justify-end gap-1">
                                    42 <span className="text-lg text-slate-300 font-medium mb-1">/100</span>
                                </div>
                                <div className="inline-flex items-center gap-1 text-[10px] font-bold text-white bg-red-500 px-2 py-0.5 rounded animate-pulse">
                                    <Shield size={10} /> CRITICAL ISSUES
                                </div>
                            </div>
                        </div>
                        
                        <div className="space-y-4">
                            <div className="p-4 bg-red-50 border border-red-100 rounded-lg flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="bg-white p-2 rounded-full text-red-600 shadow-sm"><Globe size={18}/></div>
                                    <div>
                                        <div className="font-bold text-slate-800 text-sm">NAP Data Mismatch</div>
                                        <div className="text-xs text-slate-500">Your address is different on Bing, Yelp, and 3 others.</div>
                                    </div>
                                </div>
                                <span className="text-red-600 text-xs font-bold bg-white px-2 py-1 rounded shadow-sm border border-red-100">-15 pts</span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div 
                            className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl border border-indigo-500 p-6 flex flex-col items-center text-center hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer group shadow-lg"
                            onClick={onNext}
                        >
                            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white mb-4 group-hover:bg-white group-hover:text-indigo-600 transition-colors">
                                <Zap size={24} fill="currentColor" />
                            </div>
                            <h3 className="font-bold text-white text-lg">Fix 50+ Listings Instantly</h3>
                            <p className="text-xs text-indigo-100 mt-2 leading-relaxed">
                                Sync your data across our entire partner network (Google, Apple, Facebook, & more).
                            </p>
                            <button className="mt-6 bg-white text-indigo-700 px-6 py-2 rounded-lg font-bold text-sm w-full">Claim & Fix Now</button>
                        </div>

                         <div 
                            className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col items-center text-center hover:shadow-lg transition-all cursor-pointer group relative overflow-hidden"
                            onClick={onNext} 
                        >
                            <div className="absolute top-3 right-3 bg-yellow-100 text-yellow-700 text-[10px] px-2 py-1 font-bold rounded">POPULAR</div>
                            <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-slate-800 mb-4 group-hover:scale-110 transition-transform">
                                <Swords size={24} />
                            </div>
                            <h3 className="font-bold text-slate-800 text-lg">Compare vs. Competitor</h3>
                            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                                See how you rank against the business next door. Don't let them steal your customers.
                            </p>
                            <button className="mt-6 text-slate-600 font-bold text-sm hover:text-indigo-600 transition-colors">Run Comparison Scan &rarr;</button>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        );

      case 'competitor_spy':
        return (
            <div className="w-full max-w-5xl bg-slate-900 rounded-xl shadow-2xl overflow-hidden flex flex-col">
                <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Swords className="text-red-500" /> Competitor Face-Off
                    </h2>
                    <div className="text-xs text-slate-400">Live Analysis</div>
                </div>
                <div className="flex-1 flex relative">
                    {/* Your Business */}
                    <div className="flex-1 bg-slate-900 p-8 flex flex-col items-center border-r border-slate-800">
                        <div className="text-slate-400 font-bold uppercase text-xs mb-6 tracking-widest">Your Business</div>
                        <div className="w-32 h-32 rounded-full border-4 border-red-500 flex items-center justify-center mb-6 relative">
                             <span className="text-4xl font-black text-white">42</span>
                             <div className="absolute -bottom-4 bg-red-600 text-white px-3 py-1 rounded text-xs font-bold">Risk</div>
                        </div>
                        <h3 className="text-white text-lg font-bold">Pizza Palace</h3>
                        <p className="text-slate-500 text-sm mt-2">35 Listing Errors Found</p>
                    </div>

                    {/* VS Badge */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center font-black text-slate-900 shadow-xl z-10 border-4 border-slate-900">
                        VS
                    </div>

                    {/* Competitor */}
                    <div className="flex-1 bg-slate-800 p-8 flex flex-col items-center">
                        <div className="text-slate-400 font-bold uppercase text-xs mb-6 tracking-widest">Competitor (Dominos)</div>
                        <div className="w-32 h-32 rounded-full border-4 border-green-500 flex items-center justify-center mb-6 relative">
                             <span className="text-4xl font-black text-white">88</span>
                             <div className="absolute -bottom-4 bg-green-600 text-white px-3 py-1 rounded text-xs font-bold">Dominating</div>
                        </div>
                        <h3 className="text-white text-lg font-bold">Domino's Pizza</h3>
                        <p className="text-slate-400 text-sm mt-2">Optimized on Google, Yelp & Bing</p>
                    </div>
                </div>
                <div className="bg-red-600 p-6 flex justify-between items-center">
                    <div>
                        <h3 className="text-white font-bold text-lg">You are losing customers to them right now.</h3>
                        <p className="text-red-100 text-sm">We can fix your listings to beat their score in 24 hours.</p>
                    </div>
                    <button 
                        onClick={onNext}
                        className="bg-white text-red-600 px-8 py-3 rounded font-bold hover:bg-gray-100 transition-colors shadow-lg"
                    >
                        Beat My Competitor
                    </button>
                </div>
            </div>
        );

      case 'step1':
        return (
            <div className="w-full max-w-md bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden relative">
                <div className="bg-indigo-600 p-6 text-white text-center">
                    <h2 className="text-xl font-bold mb-2">Save Your Audit</h2>
                    <p className="text-indigo-100 text-sm">Fact: 10 Minutes with us may save you <strong>$1,000s in lost revenue.</strong></p>
                </div>
                <div className="p-8">
                    <form className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Business Name</label>
                            <input type="text" className="w-full border border-gray-300 rounded p-2 text-sm" defaultValue="My Awesome Business" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email Address</label>
                            <input type="email" className="w-full border border-gray-300 rounded p-2 text-sm" placeholder="you@company.com" />
                        </div>
                        <div className="flex items-center gap-2">
                            <input type="checkbox" className="rounded text-indigo-600" defaultChecked />
                            <span className="text-xs text-slate-500">I agree to terms & conditions</span>
                        </div>
                        <button 
                            type="button" 
                            onClick={onNext}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded font-bold text-sm shadow-md transition-all"
                        >
                            Create Free Account
                        </button>
                    </form>
                    <div className="mt-6 text-center">
                        <p className="text-xs text-slate-400 mb-3">Trusted Secure Login</p>
                        <div className="flex gap-2 justify-center">
                             <button className="p-2 border rounded hover:bg-gray-50"><img src="https://img.icons8.com/color/48/google-logo.png" className="w-5 h-5"/></button>
                             <button className="p-2 border rounded hover:bg-gray-50"><Facebook size={20} className="text-blue-600"/></button>
                        </div>
                    </div>
                </div>
            </div>
        );

      case 'step2':
      case 'autoresponder': 
        return (
             <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col h-[600px]">
                <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-slate-800">Connect Your Profiles</h2>
                    <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
                        <div className="w-2 h-2 rounded-full bg-gray-200"></div>
                        <div className="w-2 h-2 rounded-full bg-gray-200"></div>
                    </div>
                </div>
                <div className="flex-1 p-12 flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-6 text-blue-600">
                        <Globe className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Sync Data Automatically</h3>
                    <p className="text-slate-500 max-w-sm mb-8">
                        If your phone, address, or website changes, ListingRanker™ synchronizes it everywhere across our network.
                    </p>
                    
                    <button 
                        onClick={onNext}
                        className="flex items-center gap-3 bg-white border border-gray-300 text-slate-700 px-6 py-3 rounded shadow-sm hover:bg-gray-50 font-bold transition-all mb-4 w-64 justify-center"
                    >
                        <img src="https://img.icons8.com/color/48/google-logo.png" className="w-5 h-5"/>
                        Connect Google
                    </button>
                    <button 
                         onClick={onNext}
                         className="flex items-center gap-3 bg-[#1877F2] text-white px-6 py-3 rounded shadow-sm hover:bg-blue-700 font-bold transition-all w-64 justify-center"
                    >
                        <Facebook className="w-5 h-5" fill="currentColor" strokeWidth={0} />
                        Connect Facebook
                    </button>
                    
                    <button onClick={onNext} className="mt-8 text-sm text-slate-400 hover:text-slate-600 underline">Skip for now</button>
                </div>
             </div>
        );

      case 'billing':
        return (
             <div className="w-full max-w-lg bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
                <div className="bg-slate-900 p-6 text-white flex justify-between items-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full blur-[50px] opacity-30"></div>
                    <div className="relative z-10">
                        <h2 className="text-lg font-bold">Pro Plan</h2>
                        <p className="text-slate-400 text-sm">10-Day Free Trial</p>
                    </div>
                    <div className="text-2xl font-bold relative z-10">$0<span className="text-sm font-normal text-slate-400">/today</span></div>
                </div>
                <div className="p-8">
                    <div className="space-y-4 mb-8">
                        <div className="flex gap-3 items-start">
                             <div className="bg-indigo-50 p-1 rounded-full text-indigo-600 mt-0.5"><CheckCircle2 className="w-4 h-4 shrink-0" /></div>
                             <div className="text-sm text-slate-700"><strong>Sync 48+ Directories:</strong> Manage Google, Yelp, Bing, Apple Maps, and more.</div>
                        </div>
                        <div className="flex gap-3 items-start">
                             <div className="bg-indigo-50 p-1 rounded-full text-indigo-600 mt-0.5"><CheckCircle2 className="w-4 h-4 shrink-0" /></div>
                             <div className="text-sm text-slate-700"><strong>Reputation Management:</strong> Monitor & respond to reviews in real-time.</div>
                        </div>
                        <div className="flex gap-3 items-start">
                             <div className="bg-indigo-50 p-1 rounded-full text-indigo-600 mt-0.5"><CheckCircle2 className="w-4 h-4 shrink-0" /></div>
                             <div className="text-sm text-slate-700"><strong>Social Media Monitor:</strong> Track what people say about you online.</div>
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-6">
                        <button 
                            onClick={onNext}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded font-bold shadow-lg transition-all"
                        >
                            Start 10-Day Free Trial
                        </button>
                        <p className="text-center text-[10px] text-slate-400 mt-4 leading-tight">
                            <Lock size={10} className="inline mr-1" /> 
                            Card required for validation. <strong>You will not be charged today.</strong> Cancel anytime.
                        </p>
                    </div>
                </div>
             </div>
        );

      case 'dashboard':
      case 'upsell':
      case 'fallback_call': 
        return (
            <div className="w-full h-[800px] bg-slate-50 flex shadow-2xl rounded-xl overflow-hidden border border-gray-200">
                {/* Sidebar */}
                <div className="w-64 bg-slate-900 text-slate-300 flex flex-col">
                    <div className="h-16 flex items-center px-6 font-bold text-white border-b border-slate-800 gap-2">
                        <ScanLine className="text-indigo-500"/> ListingRanker
                    </div>
                    <div className="p-4 space-y-2">
                        <div className="bg-indigo-600 text-white px-4 py-2 rounded flex items-center gap-3 text-sm font-medium shadow-md">
                            <LayoutDashboard size={18} /> Dashboard
                        </div>
                        <div className="hover:bg-slate-800 px-4 py-2 rounded flex items-center gap-3 text-sm font-medium cursor-pointer transition-colors">
                            <Globe size={18} /> Locations
                        </div>
                        <div className="hover:bg-slate-800 px-4 py-2 rounded flex items-center gap-3 text-sm font-medium cursor-pointer transition-colors">
                            <Star size={18} /> Review Manager
                        </div>
                        <div className="hover:bg-slate-800 px-4 py-2 rounded flex items-center gap-3 text-sm font-medium cursor-pointer transition-colors">
                            <Facebook size={18} /> Social Media
                        </div>
                        <div className="hover:bg-slate-800 px-4 py-2 rounded flex items-center gap-3 text-sm font-medium cursor-pointer transition-colors">
                            <BarChart3 size={18} /> Reports
                        </div>
                    </div>
                    <div className="mt-auto p-6">
                         <div 
                            onClick={onNext}
                            className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-lg p-3 cursor-pointer hover:scale-105 transition-transform text-center shadow-lg mb-4"
                        >
                            <div className="text-xs font-bold uppercase mb-1 flex items-center justify-center gap-1"><Award size={12}/> Get Verified</div>
                            <div className="text-[10px] opacity-90">Add Trust Badge to Site</div>
                        </div>
                         <div 
                            onClick={onNext} // Routes to referral
                            className="bg-slate-800 text-indigo-200 rounded-lg p-3 cursor-pointer hover:bg-slate-700 transition-colors text-center border border-slate-700"
                        >
                            <div className="text-xs font-bold uppercase mb-1">Refer & Earn</div>
                            <div className="text-[10px] opacity-70">Get free months</div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 flex flex-col">
                    <header className="h-16 bg-white border-b border-gray-200 flex justify-between items-center px-8">
                        <h2 className="font-bold text-slate-800">Overview</h2>
                        <div className="flex items-center gap-4">
                             <div className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold">48 Directories Active</div>
                             <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold">JD</div>
                        </div>
                    </header>
                    <main className="flex-1 p-8 overflow-y-auto">
                        <div className="grid grid-cols-3 gap-6 mb-8">
                            <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                                <div className="text-slate-400 text-xs uppercase font-bold mb-2">Listing Accuracy</div>
                                <div className="text-3xl font-bold text-slate-800">94% <span className="text-green-500 text-sm">+24%</span></div>
                            </div>
                            <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                                <div className="text-slate-400 text-xs uppercase font-bold mb-2">Total Reviews</div>
                                <div className="text-3xl font-bold text-slate-800">1,248 <span className="text-green-500 text-sm">+12</span></div>
                            </div>
                            <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                                <div className="text-slate-400 text-xs uppercase font-bold mb-2">Profile Views</div>
                                <div className="text-3xl font-bold text-slate-800">8.5k <span className="text-green-500 text-sm">+5%</span></div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-6">
                            <h3 className="font-bold text-slate-800 mb-4">Recent Sync Activity</h3>
                            <div className="space-y-4">
                                {[1,2,3].map(i => (
                                    <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-green-50 rounded-full flex items-center justify-center text-green-600"><CheckCircle2 size={16}/></div>
                                            <div>
                                                <div className="text-sm font-bold text-slate-700">Synced to Google Maps & Apple Maps</div>
                                                <div className="text-xs text-slate-400">Location Data Updated Automatically</div>
                                            </div>
                                        </div>
                                        <span className="text-xs text-slate-500 font-mono">Sync ID: #829{i}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        );

      case 'viral_badge':
        return (
            <div className="w-full max-w-4xl bg-white rounded-xl shadow-2xl overflow-hidden flex">
                <div className="w-1/2 bg-slate-900 p-8 flex flex-col justify-center text-white">
                    <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mb-6 text-slate-900 shadow-lg shadow-yellow-500/20">
                        <Award className="w-10 h-10" />
                    </div>
                    <h2 className="text-3xl font-bold mb-4">Show Off Your Stuff</h2>
                    <p className="text-slate-300 mb-8 leading-relaxed">
                        With ListingRanker™ widgets, you can show off your better reviews and high rankings on your site. Let your customers see your positive digital footprint.
                    </p>
                    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                        <div className="text-xs text-slate-400 uppercase font-bold mb-2 flex items-center gap-2">
                            <Code2 size={14} /> Embed Code
                        </div>
                        <code className="text-xs font-mono text-green-400 block break-all">
                            &lt;iframe src="listingranker.com/badge/8392" width="200" height="80" /&gt;
                        </code>
                        <button className="mt-3 flex items-center gap-2 text-xs font-bold text-white bg-slate-700 hover:bg-slate-600 px-3 py-2 rounded transition-colors">
                            <Copy size={12} /> Copy Code
                        </button>
                    </div>
                     <button onClick={onNext} className="mt-6 text-slate-400 text-xs hover:text-white transition-colors underline">Next: Invite Friends &rarr;</button>
                </div>
                <div className="w-1/2 bg-gray-50 p-12 flex flex-col items-center justify-center">
                    <h3 className="text-slate-500 text-sm font-bold uppercase mb-8">Preview Widget</h3>
                    
                    {/* The Badge Itself */}
                    <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-4 flex items-center gap-4 max-w-xs transform hover:scale-105 transition-transform">
                        <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                            98
                        </div>
                        <div>
                            <div className="text-xs font-bold text-slate-400 uppercase">Verified By</div>
                            <div className="font-bold text-indigo-900 flex items-center gap-1">
                                <ScanLine size={14} /> ListingRanker
                            </div>
                        </div>
                    </div>

                    <p className="mt-12 text-center text-xs text-slate-400 max-w-xs">
                        *Adding this badge increases website conversion by an average of 14%.
                    </p>
                </div>
            </div>
        );

    case 'referral_rewards':
        return (
            <div className="w-full max-w-3xl bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col">
                <div className="h-32 bg-indigo-600 p-8 flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                             <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                <Gift className="text-pink-300" /> Share & Earn
                            </h2>
                            <span className="text-[10px] font-bold bg-pink-500 text-white px-2 py-0.5 rounded-full">BETA</span>
                        </div>
                        
                        <p className="text-indigo-200 text-sm">Give a free scan, get a free month.</p>
                    </div>
                    <div className="text-right">
                         <div className="text-3xl font-bold text-white">$150</div>
                         <div className="text-xs text-indigo-200 font-medium">Credits Earned</div>
                    </div>
                </div>
                <div className="p-8">
                     <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-6 mb-8 flex items-center justify-between">
                         <div className="flex-1">
                             <div className="text-xs font-bold text-indigo-400 uppercase mb-2">Your Unique Referral Link</div>
                             <div className="flex gap-2">
                                 <input readOnly value="listingranker.com/ref/danny22" className="flex-1 bg-white border border-gray-200 rounded p-2 text-sm text-slate-700" />
                                 <button className="bg-indigo-600 text-white px-4 rounded font-bold text-sm">Copy</button>
                             </div>
                         </div>
                         <div className="ml-8 text-center px-8 border-l border-indigo-200">
                             <div className="text-3xl font-black text-indigo-600">3</div>
                             <div className="text-xs text-indigo-400 font-bold uppercase">Friends Joined</div>
                         </div>
                     </div>

                     <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2"><Users size={16}/> Referral Activity</h3>
                     <div className="space-y-3">
                         <div className="flex items-center justify-between p-3 border border-gray-100 rounded bg-white">
                             <div className="flex items-center gap-3">
                                 <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-xs">JP</div>
                                 <div>
                                     <div className="text-sm font-bold text-slate-800">Joe's Pizza</div>
                                     <div className="text-xs text-slate-400">Signed up 2 hours ago</div>
                                 </div>
                             </div>
                             <span className="text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded">+1 Month Credit</span>
                         </div>
                         <div className="flex items-center justify-between p-3 border border-gray-100 rounded bg-white opacity-60">
                             <div className="flex items-center gap-3">
                                 <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs">AS</div>
                                 <div>
                                     <div className="text-sm font-bold text-slate-800">Auto Shop NY</div>
                                     <div className="text-xs text-slate-400">Pending install...</div>
                                 </div>
                             </div>
                             <span className="text-slate-500 text-xs font-bold bg-slate-100 px-2 py-1 rounded">Pending</span>
                         </div>
                     </div>
                </div>
            </div>
        );

      default:
        return <div className="text-slate-500">Preview not available for this step</div>;
    }
  };

  return (
    <div className="animate-in fade-in zoom-in duration-300 w-full flex justify-center">
      {renderStage()}
    </div>
  );
};

export default CustomerPreview;