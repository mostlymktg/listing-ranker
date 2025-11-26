import React, { useState, useEffect } from 'react';
import { Activity, GitBranch, FileText, Settings, ChevronRight, Layers, DollarSign, Database, Phone, ScanLine, Play, Square, Copy, Check, Maximize2, Minimize2, Eye, CircuitBoard, Swords, Award, Gift } from 'lucide-react';
import WorkflowCanvas from './components/WorkflowCanvas';
import SpecPanel from './components/SpecPanel';
import StatsProjection from './components/StatsProjection';
import CustomerPreview from './components/CustomerPreview';
import { WorkflowNode, StepStatus } from './types';

// Defined Data for the Funnel
const nodes: WorkflowNode[] = [
  {
    id: 'scanner',
    label: 'Listing Ranker Audit (Hook)',
    description: 'Entry point. Wires into the EXISTING Audit Engine. Shows "Trusted by 40,000+ Businesses" to build instant credibility.',
    technicalSpecs: [
      'ENDPOINT READY: POST /api/v1/scan/initiate',
      'Payload: { domain: string }',
      'Response: Returns pre-calc JSON object',
      'Dev Task: Map input field to this endpoint'
    ],
    x: 50,
    y: 250,
    type: 'start',
    status: StepStatus.ACTIVE,
    icon: 'ScanLine'
  },
  {
    id: 'landing',
    label: 'Audit Results (Data Layer)',
    description: 'Renders the Scan API data. Highlights 48+ directory errors and critical missing data. Uses "Enterprise-Grade" messaging.',
    technicalSpecs: [
      'Data Source: Scan API Response',
      'Component: <ScoreCard data={response} />',
      'Asset: Fetch "Similar Case Studies" from CMS API',
      'Dev Task: Layout only (Logic is handled by API)'
    ],
    x: 300,
    y: 250,
    type: 'process',
    status: StepStatus.ACTIVE,
    icon: 'Layers'
  },
  {
    id: 'competitor_spy',
    label: 'Competitor Spy (New Feature)',
    description: 'Psychological trigger. Allows user to scan a competitor URL to generate a side-by-side comparison. Increases conversion by inducing FOMO/Competitiveness.',
    technicalSpecs: [
      'Frontend: Dual-column layout (User vs Competitor)',
      'Action: Triggers secondary scan on competitor domain',
      'Logic: If User Score < Competitor => Show "Beat Them" CTA',
      'Logic: If User Score > Competitor => Show "Stay Ahead" CTA'
    ],
    x: 550,
    y: 120,
    type: 'decision',
    status: StepStatus.PENDING,
    icon: 'Swords'
  },
  {
    id: 'step1',
    label: 'Step 1: Capture & Sync',
    description: 'CRITICAL: Submitting this form triggers the backend "New Lead" workflow immediately. Emphasize "$1,000s in saved revenue".',
    technicalSpecs: [
      'ENDPOINT READY: POST /api/v1/leads/create',
      'Action: Saves to DB + Triggers Auto-responder',
      'Dev Task: POST form data, handle 200 OK',
      'Note: Backend handles email/follow-up logic'
    ],
    x: 550,
    y: 350,
    type: 'process',
    status: StepStatus.CRITICAL,
    icon: 'Database'
  },
  {
    id: 'autoresponder',
    label: 'Backend Auto-Pilot',
    description: 'Fully automated backend process. No frontend work required. Shown here for flow context only.',
    technicalSpecs: [
      'Status: LIVE & FUNCTIONAL',
      'Logic: If step 2 not started in 15m -> Send Email',
      'Dev Task: NONE (Backend handles lifecycle)',
      'Reference: NotificationService.ts'
    ],
    x: 550,
    y: 550,
    type: 'database',
    status: StepStatus.ACTIVE,
    icon: 'Activity'
  },
  {
    id: 'step2',
    label: 'Step 2: Onboarding Sync',
    description: 'Connects the UI to the existing Onboarding API to provision the account.',
    technicalSpecs: [
      'ENDPOINT READY: PUT /api/v1/onboarding/sync',
      'Inputs: Google/FB OAuth Tokens',
      'Dev Task: Implement OAuth buttons -> Send tokens to API',
      'Backend: Handles validation and storage'
    ],
    x: 800,
    y: 350,
    type: 'process',
    status: StepStatus.ACTIVE,
    icon: 'FileText'
  },
  {
    id: 'billing',
    label: 'Stripe Integration',
    description: 'Standard Stripe wiring. Webhooks are already set up on the server to handle provisioning.',
    technicalSpecs: [
      'Integration: Stripe Elements / Checkout',
      'Config: Use "Trial Mode" Price ID',
      'Dev Task: Redirect to Checkout Session',
      'Backend: Webhook listens for "checkout.completed"'
    ],
    x: 1050,
    y: 350,
    type: 'process',
    status: StepStatus.CRITICAL,
    icon: 'DollarSign'
  },
  {
    id: 'upsell',
    label: 'Tier Logic',
    description: 'Routing logic based on user selection. Backend handles the plan assignment.',
    technicalSpecs: [
      'Standard: Direct to Dashboard',
      'Premium: Flag account for "Priority Support"',
      'Enterprise: Redirect to Call Booking (Optional)'
    ],
    x: 1300,
    y: 250,
    type: 'decision',
    status: StepStatus.PENDING,
    icon: 'GitBranch'
  },
  {
    id: 'dashboard',
    label: 'Listing Ranker Suite',
    description: 'The destination. User logs in and finds all tools/reports active (Listings, Social, Reviews).',
    technicalSpecs: [
      'Auth: Auto-login after Stripe Success',
      'Features: ALL unlocked via API flags',
      'View: Client Dashboard (White-label ready)',
      'Status: Active Customer'
    ],
    x: 1550,
    y: 350,
    type: 'end',
    status: StepStatus.COMPLETED,
    icon: 'Settings'
  },
  {
    id: 'viral_badge',
    label: 'Viral Trust Badge',
    description: 'The Growth Loop. Generates an iframe embed code for the user to place on THEIR website.',
    technicalSpecs: [
      'Output: <iframe src="listingranker.com/badge/xyz" />',
      'Benefit: User gets SEO trust signal',
      'Viral: Badge links back to Listing Ranker Home',
      'Dev Task: Create public "BadgeView" component'
    ],
    x: 1800,
    y: 350,
    type: 'process',
    status: StepStatus.PENDING,
    icon: 'Award'
  },
  {
    id: 'referral_rewards',
    label: 'Referral Rewards (New)',
    description: 'Incentivize users to invite other business owners. "Give a Scan, Get a Month Free".',
    technicalSpecs: [
      'Feature: Unique Referral Link Generator',
      'Reward: Auto-credit account on invite conversion',
      'Viral Coefficient: Target k > 1.2',
      'Dev Task: Integrate Rewardful or custom Ref API'
    ],
    x: 2050,
    y: 350,
    type: 'process',
    status: StepStatus.PENDING,
    icon: 'Gift'
  },
  {
    id: 'fallback_call',
    label: 'Book a Call (Fallback)',
    description: 'Sales override. Simulates posting a booking request to the CRM API.',
    technicalSpecs: [
      'ENDPOINT READY: POST /api/v1/leads/schedule',
      'Context: Pass Scan Score to Sales Rep',
      'Goal: Manually close to Stripe Link'
    ],
    x: 1050,
    y: 550,
    type: 'process',
    status: StepStatus.PENDING,
    icon: 'Phone'
  },
  ];

const App: React.FC = () => {
  const [activeNodeId, setActiveNodeId] = useState<string>(nodes[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isZenMode, setIsZenMode] = useState(false);
  const [viewMode, setViewMode] = useState<'blueprint' | 'customer'>('blueprint');

  const activeNode = nodes.find(n => n.id === activeNodeId) || nodes[0];

  // Auto-play / Presentation Mode Effect
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        const currentIndex = nodes.findIndex(n => n.id === activeNodeId);
        const nextIndex = currentIndex + 1;
        
        // Stop at the end of the flow
        if (nextIndex >= nodes.length) {
            setIsPlaying(false);
            setActiveNodeId(nodes[0].id); // Reset to start
        } else {
            setActiveNodeId(nodes[nextIndex].id);
        }
      }, 3000); // 3 seconds per step
    }
    return () => clearInterval(interval);
  }, [isPlaying, activeNodeId]);

  const handleNodeSelect = (id: string) => {
    setActiveNodeId(id);
    setIsPlaying(false); // Stop presentation if user manually interacts
  };

  const handleCopySpecs = () => {
    const specText = `PROJECT: Listing Ranker Integration Architecture\n` +
    `NOTE: All Backend logic is PRE-BUILT. Frontend work is strictly API integration.\n\n` + nodes.map(n => 
`## [${n.type.toUpperCase()}] ${n.label}
ID: ${n.id}
Description: ${n.description}
Status: ${n.status}
Integration Requirements:
${n.technicalSpecs.map(s => `- ${s}`).join('\n')}
`).join('\n\n' + '-'.repeat(40) + '\n\n');

    navigator.clipboard.writeText(specText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleStepAdvance = () => {
    const currentIndex = nodes.findIndex(n => n.id === activeNodeId);
    if (currentIndex < nodes.length - 1) {
        setActiveNodeId(nodes[currentIndex + 1].id);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm z-10 transition-all">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <ScanLine size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">Listing Ranker <span className="text-slate-400 font-normal">| Integration Workflow</span></h1>
            <p className="text-xs text-slate-500">API Wiring & Scalable Acquisition Architecture</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          
          {/* View Toggle */}
          <div className="bg-gray-100 p-1 rounded-lg flex gap-1 mr-4">
            <button
              onClick={() => setViewMode('blueprint')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                viewMode === 'blueprint' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <CircuitBoard size={14} /> Blueprint
            </button>
            <button
              onClick={() => setViewMode('customer')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                viewMode === 'customer' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Eye size={14} /> Customer View
            </button>
          </div>

          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              isPlaying ? 'bg-indigo-100 text-indigo-700' : 'bg-white border border-gray-300 text-slate-700 hover:bg-gray-50'
            }`}
          >
            {isPlaying ? <Square size={16} fill="currentColor" /> : <Play size={16} />}
            {isPlaying ? 'Stop Presentation' : 'Play Journey'}
          </button>

          {viewMode === 'blueprint' && (
             <button 
                onClick={() => setIsZenMode(!isZenMode)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                isZenMode ? 'bg-indigo-600 text-white shadow-md' : 'bg-white border border-gray-300 text-slate-700 hover:bg-gray-50'
                }`}
                title="Focus Mode for Screen Recording"
            >
                {isZenMode ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                {isZenMode ? 'Exit Zen Mode' : 'Zen Mode'}
            </button>
          )}

          {!isZenMode && viewMode === 'blueprint' && (
            <button 
                onClick={handleCopySpecs}
                className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 text-white rounded-md text-sm font-medium hover:bg-slate-900 transition-colors"
            >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Specs Copied!' : 'Copy Dev Specs'}
            </button>
          )}

        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex flex-1 overflow-hidden">
        
        {viewMode === 'blueprint' ? (
          <>
            {/* Left: Interactive Canvas */}
            <div className="flex-1 relative bg-slate-50 overflow-hidden flex flex-col transition-all duration-500">
              <div className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur p-2 rounded-md border border-gray-200 text-xs text-slate-500 shadow-sm flex items-center gap-2">
                 {isPlaying && <span className="animate-pulse w-2 h-2 rounded-full bg-green-500"></span>}
                 {isPlaying ? 'Presenting User Journey...' : 'Interactive Workflow Map - Click nodes to view Integration Specs'}
              </div>
              
              <WorkflowCanvas 
                nodes={nodes} 
                activeNodeId={activeNodeId} 
                onNodeSelect={handleNodeSelect} 
              />

              {/* Bottom overlay stats - Hidden in Zen Mode */}
              {!isZenMode && (
                <div className="h-1/3 border-t border-gray-200 bg-white p-6 overflow-y-auto transition-all duration-300">
                    <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
                    <Activity size={16} /> Projected Scale (Listing Ranker Growth)
                    </h3>
                    <div className="w-full h-full pb-8">
                        <StatsProjection />
                    </div>
                </div>
              )}
            </div>

            {/* Right: Specification Panel - Hidden in Zen Mode */}
            {!isZenMode && (
              <div className="w-[400px] bg-white border-l border-gray-200 shadow-xl z-20 flex flex-col transition-all duration-300">
                <SpecPanel node={activeNode} />
              </div>
            )}
          </>
        ) : (
          /* Customer Preview Mode */
          <div className="flex-1 bg-gray-100 flex justify-center overflow-auto p-8">
              <CustomerPreview activeNodeId={activeNodeId} onNext={handleStepAdvance} />
          </div>
        )}

      </div>
    </div>
  );
};

export default App;