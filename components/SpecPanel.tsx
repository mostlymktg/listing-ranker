import React, { useState, useEffect } from 'react';
import { WorkflowNode, StepStatus } from '../types';
import { CheckCircle2, AlertTriangle, Code2, ArrowRight, CreditCard, Search, Server, Phone, Calendar, Loader2, Database, Swords, Award, Gift } from 'lucide-react';

interface SpecPanelProps {
  node: WorkflowNode;
}

const SpecPanel: React.FC<SpecPanelProps> = ({ node }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Step 1 Specific State
  const [step1Data, setStep1Data] = useState({ name: '', email: '' });
  const [step1Errors, setStep1Errors] = useState({ name: '', email: '' });

  // Reset state when switching nodes
  useEffect(() => {
    setIsSubmitting(false);
    setFormSubmitted(false);
    setStep1Data({ name: '', email: '' });
    setStep1Errors({ name: '', email: '' });
  }, [node.id]);

  const handleCallSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API network request
    setTimeout(() => {
        setIsSubmitting(false);
        setFormSubmitted(true);
    }, 1500);
  };

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = { name: '', email: '' };
    let isValid = true;

    if (!step1Data.name.trim()) {
      errors.name = 'Name is required';
      isValid = false;
    }

    if (!step1Data.email.trim()) {
      errors.email = 'Email is required';
      isValid = false;
    } else if (!validateEmail(step1Data.email)) {
      errors.email = 'Please enter a valid email address';
      isValid = false;
    }

    setStep1Errors(errors);

    if (isValid) {
      setIsSubmitting(true);
      // Simulate API network request
      setTimeout(() => {
        setIsSubmitting(false);
        setFormSubmitted(true);
      }, 1500);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header Image/Color Context */}
      <div className="h-32 bg-gradient-to-br from-indigo-900 to-slate-900 p-6 flex flex-col justify-end relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full blur-[50px] opacity-20"></div>
        <h2 className="text-white text-xl font-bold relative z-10">{node.label}</h2>
        <div className="flex items-center gap-2 mt-2 relative z-10">
          <span className={`text-[10px] px-2 py-0.5 rounded uppercase tracking-wider font-bold ${
            node.status === StepStatus.CRITICAL ? 'bg-red-500/20 text-red-200 border border-red-500/50' : 'bg-indigo-500/20 text-indigo-200 border border-indigo-500/50'
          }`}>
            {node.status}
          </span>
          <span className="text-slate-400 text-xs">ID: {node.id}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 overflow-y-auto">
        
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-3 flex items-center gap-2">
             <ArrowRight size={14} className="text-indigo-600" />
             Workflow Context
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-100">
            {node.description}
          </p>
        </div>

        <div className="mb-8">
          <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-3 flex items-center gap-2">
             <Code2 size={14} className="text-purple-600" />
             Integration Requirements
          </h3>
          
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 p-3 rounded mb-4">
              <div className="bg-emerald-100 p-1 rounded-full text-emerald-600">
                <Server size={14} />
              </div>
              <span className="text-xs font-semibold text-emerald-800">Backend Logic Ready - Integration Only</span>
          </div>

          <ul className="space-y-3">
            {node.technicalSpecs.map((spec, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 group">
                <div className="mt-1 min-w-[16px]">
                   {spec.includes('ENDPOINT') || spec.includes('Status: LIVE') ? (
                     <CheckCircle2 size={16} className="text-emerald-500" />
                   ) : spec.includes('Dev Task') ? (
                     <Code2 size={16} className="text-blue-500" />
                   ) : spec.includes('CRITICAL') ? (
                     <AlertTriangle size={16} className="text-amber-500" />
                   ) : (
                     <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-1.5"></div>
                   )}
                </div>
                <span className={spec.includes('ENDPOINT') ? 'font-mono text-xs font-semibold text-slate-800 bg-slate-100 px-1 py-0.5 rounded' : ''}>
                    {spec}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Mock Preview Section based on Node Type */}
        {node.id === 'scanner' && (
             <div className="border rounded-lg p-4 bg-gray-50">
                <div className="text-xs font-semibold text-slate-500 mb-2">Listing Ranker Audit Tool</div>
                <div className="bg-white rounded border border-gray-200 p-4 shadow-sm">
                   <div className="flex items-center justify-between mb-4">
                      <div className="font-bold text-indigo-900 text-sm">Listing Ranker</div>
                      <div className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">API Live & Ready</div>
                   </div>
                   <div className="flex items-center gap-2 border rounded p-2 mb-2 bg-slate-50">
                      <Search size={14} className="text-slate-400"/>
                      <div className="text-xs text-slate-400">Enter Business Domain...</div>
                   </div>
                   <div className="w-full h-8 bg-indigo-600 rounded text-center flex items-center justify-center text-white text-xs font-medium shadow-md">
                      Run Free Scan
                   </div>
                </div>
             </div>
        )}

        {node.id === 'competitor_spy' && (
             <div className="border border-red-100 bg-red-50/50 rounded-lg p-4">
                 <div className="flex items-center gap-2 text-red-800 font-bold text-sm mb-2">
                    <Swords size={16} />
                    Competitor API Logic
                </div>
                <div className="text-xs text-slate-600 mb-3">
                    Triggered from Results Page. Requires 2nd API call to <code className="bg-slate-200 px-1 rounded">/api/v1/scan</code> with competitor domain.
                </div>
                <div className="flex gap-2">
                    <div className="flex-1 bg-white p-2 rounded border border-gray-200 text-center">
                        <div className="text-[10px] text-slate-400 uppercase font-bold">You</div>
                        <div className="text-lg font-black text-red-500">42</div>
                    </div>
                     <div className="flex-1 bg-white p-2 rounded border border-gray-200 text-center">
                        <div className="text-[10px] text-slate-400 uppercase font-bold">Them</div>
                        <div className="text-lg font-black text-green-500">88</div>
                    </div>
                </div>
             </div>
        )}

        {node.id === 'viral_badge' && (
             <div className="border border-yellow-100 bg-yellow-50/50 rounded-lg p-4">
                 <div className="flex items-center gap-2 text-yellow-800 font-bold text-sm mb-2">
                    <Award size={16} />
                    Embeddable Widget
                </div>
                <div className="bg-white p-3 rounded border border-gray-200 shadow-sm flex items-center justify-between">
                     <div className="flex items-center gap-2">
                         <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold">98</div>
                         <div className="text-[10px] font-bold text-slate-500">VERIFIED</div>
                     </div>
                     <div className="text-[8px] text-indigo-400">by ListingRanker</div>
                </div>
                <div className="mt-3 text-[10px] text-slate-500 bg-white p-2 border border-slate-200 rounded font-mono break-all">
                    &lt;iframe src="..." /&gt;
                </div>
             </div>
        )}

        {node.id === 'referral_rewards' && (
             <div className="border border-pink-100 bg-pink-50/50 rounded-lg p-4">
                 <div className="flex items-center gap-2 text-pink-800 font-bold text-sm mb-2">
                    <Gift size={16} />
                    Referral API Integration
                </div>
                <div className="text-xs text-slate-600 mb-3">
                    Wires into billing engine to auto-apply credits when invited users convert.
                </div>
                <div className="bg-white p-2 rounded border border-gray-200 flex items-center justify-between gap-2">
                    <code className="text-[10px] bg-slate-100 px-1 rounded flex-1">ref/danny22</code>
                    <div className="text-[10px] font-bold text-green-600 bg-green-50 px-2 rounded">Active</div>
                </div>
             </div>
        )}

        {node.id === 'landing' && (
             <div className="border rounded-lg p-4 bg-gray-50">
                <div className="text-xs font-semibold text-slate-500 mb-2">Audit Result Card</div>
                <div className="flex gap-2 overflow-hidden">
                    <div className="w-full bg-white rounded border shadow-sm flex flex-col p-3">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-xs font-bold text-slate-700">Health Score</span>
                            <span className="text-lg font-bold text-red-500">42/100</span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-2">
                            <div className="w-[42%] h-full bg-red-500"></div>
                        </div>
                        <div className="text-[10px] text-slate-500">3 Critical Issues Found</div>
                    </div>
                </div>
             </div>
        )}

        {node.id === 'step1' && (
             <div className="border border-indigo-100 bg-white rounded-lg p-4 shadow-sm">
                <div className="text-xs font-semibold text-slate-700 mb-3 flex items-center gap-2 uppercase tracking-wider">
                    <Database size={14} className="text-indigo-600"/>
                    Lead Capture Simulation
                </div>
                
                {!formSubmitted ? (
                  <form onSubmit={handleStep1Submit} className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Full Name *</label>
                      <input 
                        type="text" 
                        value={step1Data.name}
                        onChange={(e) => setStep1Data({...step1Data, name: e.target.value})}
                        className={`w-full text-xs border ${step1Errors.name ? 'border-red-500' : 'border-slate-200'} rounded p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all`}
                        placeholder="Business Owner Name"
                      />
                      {step1Errors.name && <p className="text-[10px] text-red-500 mt-1">{step1Errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Email Address *</label>
                      <input 
                        type="text" 
                        value={step1Data.email}
                        onChange={(e) => setStep1Data({...step1Data, email: e.target.value})}
                        className={`w-full text-xs border ${step1Errors.email ? 'border-red-500' : 'border-slate-200'} rounded p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all`}
                        placeholder="name@company.com"
                      />
                      {step1Errors.email && <p className="text-[10px] text-red-500 mt-1">{step1Errors.email}</p>}
                    </div>
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 px-4 rounded shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={14} className="animate-spin" />
                          Syncing to CRM...
                        </>
                      ) : (
                        'Create Lead Account'
                      )}
                    </button>
                    <div className="text-[10px] text-center text-slate-400 mt-2 p-2 bg-slate-50 rounded border border-slate-100">
                       <span className="font-semibold text-slate-600">Dev Note:</span> On success, API returns <code>200 OK</code> and triggers backend <code>NewLeadWorkflow</code>.
                    </div>
                  </form>
                ) : (
                  <div className="text-center p-6 bg-emerald-50 rounded border border-emerald-100 animate-in fade-in duration-300">
                    <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <CheckCircle2 size={20} />
                    </div>
                    <h4 className="text-sm font-bold text-emerald-800 mb-1">Lead Created</h4>
                    <p className="text-xs text-emerald-700 mb-3">Data synced to backend. Auto-responder trigger fired.</p>
                    <button 
                        onClick={() => setFormSubmitted(false)}
                        className="text-[10px] font-medium text-emerald-600 underline hover:text-emerald-800"
                    >
                        Reset Form
                    </button>
                  </div>
                )}
             </div>
        )}

        {node.id === 'dashboard' && (
             <div className="border rounded-lg p-4 bg-gray-50">
                <div className="text-xs font-semibold text-slate-500 mb-2">Unified Dashboard (Unlocked)</div>
                <div className="bg-white rounded border border-gray-200 p-2 shadow-sm grid grid-cols-2 gap-2">
                   <div className="bg-indigo-50 p-2 rounded border border-indigo-100">
                      <div className="w-4 h-4 bg-indigo-200 rounded mb-1"></div>
                      <div className="w-12 h-2 bg-indigo-200 rounded"></div>
                      <div className="text-[8px] text-indigo-400 mt-1">Social Sync</div>
                   </div>
                   <div className="bg-slate-50 p-2 rounded border border-slate-100">
                      <div className="w-4 h-4 bg-slate-200 rounded mb-1"></div>
                      <div className="w-12 h-2 bg-slate-200 rounded"></div>
                       <div className="text-[8px] text-slate-400 mt-1">Reputation</div>
                   </div>
                   <div className="col-span-2 bg-emerald-50 p-2 rounded border border-emerald-100 flex items-center justify-between">
                      <span className="text-[10px] text-emerald-700 font-bold">48 Directories Active</span>
                      <CheckCircle2 size={12} className="text-emerald-600"/>
                   </div>
                </div>
             </div>
        )}

        {node.id === 'billing' && (
            <div className="border border-indigo-100 bg-indigo-50 rounded-lg p-4">
                <div className="flex items-center gap-2 text-indigo-800 font-semibold text-sm mb-2">
                    <CreditCard size={16} />
                    Stripe Checkout Config
                </div>
                <p className="text-xs text-indigo-900 leading-relaxed mb-2">
                    Mode: <code>subscription</code><br/>
                    Trial: <code>10 Days</code> (Free)<br/>
                    Auth: <code>SetupIntent</code> (No Charge)<br/>
                    Success URL: <code>/dashboard</code>
                </p>
                <div className="w-full h-1 bg-indigo-200 rounded overflow-hidden">
                   <div className="h-full w-2/3 bg-indigo-500"></div>
                </div>
            </div>
        )}

        {node.id === 'fallback_call' && (
             <div className="border border-slate-200 bg-white rounded-lg p-4 shadow-sm">
                <div className="text-xs font-semibold text-slate-700 mb-3 flex items-center gap-2 uppercase tracking-wider">
                    <Phone size={14} className="text-indigo-600"/>
                    Sales Override: Manual Booking
                </div>
                
                {!formSubmitted ? (
                  <form onSubmit={handleCallSubmit} className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Contact Name</label>
                      <div className="relative">
                        <input 
                          type="text" 
                          required
                          className="w-full text-xs border border-slate-200 rounded p-2 pl-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                          placeholder="Ex. John Doe"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Preferred Time</label>
                      <div className="relative flex items-center">
                         <Calendar size={14} className="absolute left-2 text-slate-400 pointer-events-none"/>
                        <input 
                          type="datetime-local" 
                          required
                          className="w-full text-xs border border-slate-200 rounded p-2 pl-8 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-600"
                        />
                      </div>
                    </div>
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 px-4 rounded shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={14} className="animate-spin" />
                          Scheduling...
                        </>
                      ) : (
                        'Confirm Booking Request'
                      )}
                    </button>
                    <p className="text-[10px] text-center text-slate-400 mt-2">
                       Triggers API event: <code className="bg-slate-100 px-1 py-0.5 rounded text-slate-600">POST /api/v1/leads/schedule</code>
                    </p>
                  </form>
                ) : (
                  <div className="text-center p-6 bg-emerald-50 rounded border border-emerald-100 animate-in fade-in duration-300">
                    <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <CheckCircle2 size={20} />
                    </div>
                    <h4 className="text-sm font-bold text-emerald-800 mb-1">Request Received</h4>
                    <p className="text-xs text-emerald-700 mb-3">Your dedicated account manager has been notified.</p>
                    <button 
                        onClick={() => setFormSubmitted(false)}
                        className="text-[10px] font-medium text-emerald-600 underline hover:text-emerald-800"
                    >
                        Book another time
                    </button>
                  </div>
                )}
             </div>
        )}

      </div>

      {/* Footer Actions */}
      <div className="p-6 border-t border-gray-200 bg-slate-50">
        <button className="w-full py-2 px-4 bg-white border border-gray-300 rounded-md text-sm font-medium text-slate-700 shadow-sm hover:bg-gray-50 flex items-center justify-center gap-2">
          <Code2 size={16} />
          View API Schema
        </button>
      </div>
    </div>
  );
};

export default SpecPanel;