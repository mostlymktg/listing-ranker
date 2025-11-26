import React, { useMemo } from 'react';
import { WorkflowNode, StepStatus } from '../types';
import { Layers, Database, Activity, FileText, DollarSign, GitBranch, Settings, Phone, ArrowRight, ScanLine, Swords, Award, Gift } from 'lucide-react';

interface WorkflowCanvasProps {
  nodes: WorkflowNode[];
  activeNodeId: string;
  onNodeSelect: (id: string) => void;
}

const NODE_WIDTH = 180;
const NODE_HEIGHT = 80;

const WorkflowCanvas: React.FC<WorkflowCanvasProps> = ({ nodes, activeNodeId, onNodeSelect }) => {
  
  // Define edges manually based on the logic described
  const edges = useMemo(() => [
    { from: 'scanner', to: 'landing', label: 'Analysis Complete' },
    { from: 'landing', to: 'step1', label: 'Direct Claim' },
    { from: 'landing', to: 'competitor_spy', type: 'dashed', label: 'Compare vs Others' },
    { from: 'competitor_spy', to: 'step1', label: 'Beat Them' },
    { from: 'step1', to: 'step2' },
    { from: 'step1', to: 'autoresponder', type: 'dashed', label: 'Dropout Trigger' },
    { from: 'autoresponder', to: 'step2', type: 'curved', label: 'Recovery' },
    { from: 'step2', to: 'billing' },
    { from: 'billing', to: 'dashboard', label: 'Success' },
    { from: 'billing', to: 'fallback_call', type: 'dashed', label: 'Hesitation' },
    { from: 'billing', to: 'upsell', label: 'Tier Select' },
    { from: 'upsell', to: 'dashboard' },
    { from: 'dashboard', to: 'viral_badge', label: 'Unlock Badge' },
    { from: 'viral_badge', to: 'referral_rewards', label: 'Invite Peers' },
  ], []);

  const getIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Layers': return <Layers size={20} />;
      case 'Database': return <Database size={20} />;
      case 'Activity': return <Activity size={20} />;
      case 'FileText': return <FileText size={20} />;
      case 'DollarSign': return <DollarSign size={20} />;
      case 'GitBranch': return <GitBranch size={20} />;
      case 'Settings': return <Settings size={20} />;
      case 'Phone': return <Phone size={20} />;
      case 'ScanLine': return <ScanLine size={20} />;
      case 'Swords': return <Swords size={20} />;
      case 'Award': return <Award size={20} />;
      case 'Gift': return <Gift size={20} />;
      default: return <Layers size={20} />;
    }
  };

  // Helper to draw connections
  const renderConnection = (edge: any) => {
    const source = nodes.find(n => n.id === edge.from);
    const target = nodes.find(n => n.id === edge.to);
    if (!source || !target) return null;

    // Calculate connection points
    const startX = source.x + NODE_WIDTH;
    const startY = source.y + NODE_HEIGHT / 2;
    const endX = target.x;
    const endY = target.y + NODE_HEIGHT / 2;

    // Bezier control points
    const cp1X = startX + (endX - startX) / 2;
    const cp1Y = startY;
    const cp2X = startX + (endX - startX) / 2;
    const cp2Y = endY;

    // Handle vertical/backward connections for loops (like autoresponder)
    let pathD = `M ${startX} ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${endX} ${endY}`;

    if (edge.from === 'step1' && edge.to === 'autoresponder') {
       pathD = `M ${source.x + NODE_WIDTH/2} ${source.y + NODE_HEIGHT} L ${source.x + NODE_WIDTH/2} ${target.y} L ${target.x + NODE_WIDTH/2} ${target.y}`;
    } else if (edge.from === 'autoresponder' && edge.to === 'step2') {
        pathD = `M ${source.x + NODE_WIDTH} ${source.y + NODE_HEIGHT/2} C ${target.x} ${source.y}, ${source.x + NODE_WIDTH} ${target.y + NODE_HEIGHT}, ${target.x} ${target.y + NODE_HEIGHT}`;
    } else if (edge.from === 'landing' && edge.to === 'competitor_spy') {
        // Upward curve
        pathD = `M ${source.x + NODE_WIDTH/2} ${source.y} L ${source.x + NODE_WIDTH/2} ${target.y + NODE_HEIGHT/2} L ${target.x} ${target.y + NODE_HEIGHT/2}`;
    } else if (edge.from === 'competitor_spy' && edge.to === 'step1') {
         // Downward connect
         pathD = `M ${source.x + NODE_WIDTH} ${source.y + NODE_HEIGHT/2} L ${target.x + NODE_WIDTH/2} ${source.y + NODE_HEIGHT/2} L ${target.x + NODE_WIDTH/2} ${target.y}`;
    }

    const pathId = `path-${edge.from}-${edge.to}`;

    return (
      <g key={`${edge.from}-${edge.to}`}>
        {/* Definition for flow animation */}
        <defs>
            <path id={pathId} d={pathD} />
        </defs>

        <path
          d={pathD}
          fill="none"
          stroke={edge.type === 'dashed' ? '#cbd5e1' : '#cbd5e1'}
          strokeWidth="2"
          strokeDasharray={edge.type === 'dashed' ? '5,5' : 'none'}
          className="transition-all duration-500"
        />

        {/* Traffic/Flow Animation */}
        <circle r="3" fill={edge.type === 'dashed' ? '#94a3b8' : '#3b82f6'}>
            <animateMotion dur={edge.type === 'dashed' ? "6s" : "3s"} repeatCount="indefinite">
                <mpath href={`#${pathId}`} />
            </animateMotion>
        </circle>
        
        {/* Secondary Particle for busier look on main paths */}
        {!edge.type && (
            <circle r="2" fill="#60a5fa">
                <animateMotion dur="3s" begin="1.5s" repeatCount="indefinite">
                    <mpath href={`#${pathId}`} />
                </animateMotion>
            </circle>
        )}

        {edge.label && (
          <rect 
            x={(startX + endX)/2 - 40} 
            y={(startY + endY)/2 - 10} 
            width="80" 
            height="20" 
            fill="#ffffff" 
            rx="4"
          />
        )}
        {edge.label && (
          <text
            x={(startX + endX)/2}
            y={(startY + endY)/2 + 4}
            textAnchor="middle"
            fill="#64748b"
            fontSize="10"
            fontWeight="500"
          >
            {edge.label}
          </text>
        )}
        <circle cx={endX} cy={endY} r="3" fill={edge.type === 'dashed' ? '#94a3b8' : '#3b82f6'} />
      </g>
    );
  };

  return (
    <div className="w-full h-full overflow-auto bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-slate-50">
      <svg className="w-[2400px] h-[900px]">
        <defs>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="#000000" floodOpacity="0.1" />
          </filter>
        </defs>
        
        {/* Connections Layer */}
        {edges.map(renderConnection)}

        {/* Nodes Layer */}
        {nodes.map((node) => {
          const isActive = node.id === activeNodeId;
          const isNew = node.id === 'referral_rewards' || node.id === 'competitor_spy';
          return (
            <g 
              key={node.id} 
              onClick={() => onNodeSelect(node.id)}
              className="cursor-pointer hover:opacity-90 transition-opacity"
            >
              {/* Node Box */}
              <rect
                x={node.x}
                y={node.y}
                width={NODE_WIDTH}
                height={NODE_HEIGHT}
                rx="12"
                fill={isActive ? '#eff6ff' : '#ffffff'}
                stroke={isActive ? '#2563eb' : '#e2e8f0'}
                strokeWidth={isActive ? '3' : '1'}
                filter="url(#shadow)"
                className="transition-all duration-300"
              />
              
              {/* Active Pulse Effect */}
              {isActive && (
                 <rect
                    x={node.x - 4}
                    y={node.y - 4}
                    width={NODE_WIDTH + 8}
                    height={NODE_HEIGHT + 8}
                    rx="16"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                    opacity="0.5"
                 >
                    <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="stroke-width" values="1;4;1" dur="2s" repeatCount="indefinite" />
                 </rect>
              )}
              
              {/* Header strip */}
              <rect
                x={node.x}
                y={node.y}
                width={NODE_WIDTH}
                height="6"
                rx="0"
                className="rounded-t-xl"
                fill={
                  node.status === StepStatus.CRITICAL ? '#ef4444' :
                  node.type === 'database' ? '#f59e0b' :
                  node.type === 'start' ? '#10b981' : '#3b82f6'
                }
              />

              {/* Icon Container */}
              <foreignObject x={node.x + 12} y={node.y + 20} width="30" height="30">
                <div className={`flex items-center justify-center w-8 h-8 rounded-md ${isActive ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                  {getIcon(node.icon)}
                </div>
              </foreignObject>

              {/* Text Content */}
              <text
                x={node.x + 50}
                y={node.y + 35}
                fill={isActive ? '#1e293b' : '#334155'}
                fontSize="13"
                fontWeight="600"
                fontFamily="sans-serif"
              >
                {node.label.length > 18 ? node.label.substring(0, 16) + '..' : node.label}
              </text>
               <text
                x={node.x + 50}
                y={node.y + 55}
                fill="#64748b"
                fontSize="10"
                fontFamily="sans-serif"
              >
                {node.type.toUpperCase()}
              </text>
              
              {/* Status Indicator */}
              <circle cx={node.x + NODE_WIDTH - 15} cy={node.y + 15} r="3" fill={
                 node.status === StepStatus.CRITICAL ? '#ef4444' :
                 node.status === StepStatus.COMPLETED ? '#10b981' : '#94a3b8'
              } />

              {/* NEW Badge */}
              {isNew && (
                  <rect x={node.x + NODE_WIDTH - 40} y={node.y - 10} width="34" height="16" rx="4" fill="#ef4444" />
              )}
              {isNew && (
                  <text x={node.x + NODE_WIDTH - 23} y={node.y + 2} fill="white" fontSize="9" fontWeight="bold" textAnchor="middle">NEW</text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default WorkflowCanvas;