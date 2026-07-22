import React, { useState, useEffect } from 'react';
import './InflammationDiagram.css';

const InflammationDiagram = () => {
  const [activeState, setActiveState] = useState('healthy');
  const [isAnimating, setIsAnimating] = useState(false);

  const states = {
    healthy: {
      title: 'Healthy homeostasis',
      subtitle: '(healthy attractor)',
      description: 'Normal physiological state',
      color: '#E8F4F8',
      icon: '🏥'
    },
    acute: {
      title: 'Acute inflammatory state',
      subtitle: '',
      description: 'Response to injury/pathogenic/metabolic/stress trigger',
      color: '#F5E6D3',
      icon: '⚠️'
    },
    resolved: {
      title: 'Restored homeostasis',
      subtitle: '(resolved state)',
      description: 'Successful resolution pathway',
      color: '#E8F8E8',
      icon: '✓'
    },
    chronic: {
      title: 'Chronic inflammation',
      subtitle: '(chronic disease attractor)',
      description: 'Failed resolution pathway',
      color: '#F8E8E8',
      icon: '⚠️'
    }
  };

  const cellTypes = {
    resolved: [
      { name: 'SPM', label: 'Specialized Pro-resolving Mediators', color: '#9ECAE1' },
      { name: 'Efferocytosis', label: 'Cell Clearance', color: '#B3CDE3' },
      { name: 'M2 macrophages', label: 'Anti-inflammatory', color: '#8FA3C1' },
      { name: 'Treg', label: 'Regulatory T cells', color: '#90EE90' },
      { name: 'Tissue repair', label: 'Tissue Remodeling', color: '#FFB6C1' }
    ],
    chronic: [
      { name: 'Unresolved damage', label: 'Persistent Injury', color: '#FF6B6B' },
      { name: 'Fibrosis', label: 'Scarring', color: '#FFA07A' },
      { name: 'Autoimmunity', label: 'Immune Dysfunction', color: '#FFB6C1' },
      { name: 'Metabolic dysregulation', label: 'Metabolism', color: '#FFDAB9' },
      { name: 'Neuro-immune loops', label: 'Neural Immune', color: '#FFE4B5' }
    ]
  };

  const layers = [
    { name: 'Innate immune circuits', color: '#E0F0FF', icon: '🛡️' },
    { name: 'Stromal and fibrotic remodeling', color: '#F0E8D0', icon: '🔄' },
    { name: 'Adaptive immune memory', color: '#D8F0E8', icon: '💾' },
    { name: 'Metabolic / neuro-immune layer', color: '#E8D8F0', icon: '⚡' }
  ];

  const handleStateChange = (newState) => {
    setIsAnimating(true);
    setActiveState(newState);
    setTimeout(() => setIsAnimating(false), 600);
  };

  return (
    <div className="inflammation-container">
      <div className="header">
        <h1>Inflammation & Homeostasis Dynamics</h1>
        <p>Interactive pathway analysis of inflammation resolution vs. chronicity</p>
      </div>

      {/* State Navigation */}
      <div className="state-navigation">
        {Object.entries(states).map(([key, state]) => (
          <button
            key={key}
            className={`state-btn ${activeState === key ? 'active' : ''}`}
            onClick={() => handleStateChange(key)}
            style={{
              backgroundColor: activeState === key ? state.color : 'transparent',
              borderColor: state.color
            }}
          >
            <span className="icon">{state.icon}</span>
            <span className="label">{state.title}</span>
          </button>
        ))}
      </div>

      {/* Main Diagram Canvas */}
      <div className="diagram-canvas">
        <svg className="pathway-svg" viewBox="0 0 1400 900" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="healthyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E8F4F8" />
              <stop offset="100%" stopColor="#D0EEF5" />
            </linearGradient>
            <linearGradient id="acuteGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5E6D3" />
              <stop offset="100%" stopColor="#F0D9BD" />
            </linearGradient>
            <linearGradient id="resolvedGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E8F8E8" />
              <stop offset="100%" stopColor="#D0F5D0" />
            </linearGradient>
            <linearGradient id="chronicGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F8E8E8" />
              <stop offset="100%" stopColor="#F5D0D0" />
            </linearGradient>
            
            <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#666" />
            </marker>
            <marker id="arrowhead-dashed" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#999" />
            </marker>
          </defs>

          {/* Background Zones */}
          <rect x="50" y="100" width="300" height="400" rx="20" fill="url(#healthyGradient)" opacity="0.6" stroke="#8FC9E6" strokeWidth="2" />
          <text x="200" y="150" textAnchor="middle" fontSize="18" fontWeight="bold">Healthy homeostasis</text>
          <text x="200" y="175" textAnchor="middle" fontSize="14" fill="#555">(healthy attractor)</text>

          <rect x="350" y="80" width="400" height="350" rx="20" fill="url(#acuteGradient)" opacity="0.5" stroke="#D4B896" strokeWidth="2" />
          <text x="550" y="140" textAnchor="middle" fontSize="18" fontWeight="bold">Acute inflammatory state</text>

          <rect x="800" y="50" width="350" height="280" rx="20" fill="url(#resolvedGradient)" opacity="0.6" stroke="#9ECF9E" strokeWidth="2" />
          <text x="975" y="110" textAnchor="middle" fontSize="18" fontWeight="bold">Restored homeostasis</text>
          <text x="975" y="135" textAnchor="middle" fontSize="14" fill="#555">(resolved state)</text>

          <rect x="450" y="400" width="500" height="350" rx="20" fill="url(#chronicGradient)" opacity="0.5" stroke="#E8B8B8" strokeWidth="2" />
          <text x="700" y="460" textAnchor="middle" fontSize="18" fontWeight="bold">Chronic inflammation</text>
          <text x="700" y="485" textAnchor="middle" fontSize="14" fill="#555">(chronic disease attractor)</text>

          {/* Trigger */}
          <rect x="50" y="250" width="280" height="120" rx="10" fill="#CCCCFF" opacity="0.7" stroke="#6666FF" strokeWidth="2" />
          <text x="190" y="290" textAnchor="middle" fontSize="16" fontWeight="bold">Injury / pathogenic /</text>
          <text x="190" y="315" textAnchor="middle" fontSize="16" fontWeight="bold">metabolic / stress trigger</text>

          {/* Main pathway arrows */}
          <path d="M 330 310 Q 400 250 350 150" stroke="#666" strokeWidth="4" fill="none" markerEnd="url(#arrowhead)" />
          
          {/* Resolution pathway */}
          <path d="M 750 200 Q 800 180 800 150" stroke="#6BBF59" strokeWidth="5" fill="none" markerEnd="url(#arrowhead)" strokeDasharray={activeState === 'resolved' ? 'none' : '5,5'} opacity={activeState === 'resolved' ? 1 : 0.6} />
          <text x="760" y="170" fontSize="12" fill="#666">Resolution</text>
          <text x="760" y="185" fontSize="12" fill="#666">checkpoint</text>

          {/* Chronic pathway */}
          <path d="M 650 400 Q 680 420 700 450" stroke="#E74C3C" strokeWidth="4" fill="none" markerEnd="url(#arrowhead)" strokeDasharray={activeState === 'chronic' ? 'none' : '5,5'} opacity={activeState === 'chronic' ? 1 : 0.5} />

          {/* Single target arrow */}
          <g opacity={activeState === 'acute' ? 1 : 0.3}>
            <path d="M 500 350 L 500 380" stroke="#999" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <text x="520" y="375" fontSize="12" fill="#666">Single-target:</text>
            <text x="520" y="390" fontSize="12" fill="#666">local effect only</text>
          </g>

          {/* Multi-target intervention arrows */}
          <g opacity={activeState === 'chronic' ? 1 : 0.5}>
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <line x1={750 + i * 50} y1="750" x2={750 + i * 50} y2="680" stroke="#4A90E2" strokeWidth="3" markerEnd="url(#arrowhead)" />
                <circle cx={750 + i * 50} cy="730" r="4" fill="#4A90E2" />
              </g>
            ))}
            <text x="700" y="770" fontSize="12" fontWeight="bold" fill="#333">Multi-target intervention</text>
          </g>
        </svg>

        {/* Cell Types Display */}
        <div className="cells-display">
          {activeState === 'resolved' && (
            <div className="cell-group resolved">
              <h3>Resolution Markers</h3>
              <div className="cells-grid">
                {cellTypes.resolved.map((cell, idx) => (
                  <div key={idx} className="cell-card" style={{ borderLeftColor: cell.color }}>
                    <div className="cell-name">{cell.name}</div>
                    <div className="cell-label">{cell.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeState === 'chronic' && (
            <div className="cell-group chronic">
              <h3>Chronic Markers</h3>
              <div className="cells-grid">
                {cellTypes.chronic.map((cell, idx) => (
                  <div key={idx} className="cell-card" style={{ borderLeftColor: cell.color }}>
                    <div className="cell-name">{cell.name}</div>
                    <div className="cell-label">{cell.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Layers Information */}
        <div className="layers-info">
          <h3>Therapeutic Layers</h3>
          <div className="layers-list">
            {layers.map((layer, idx) => (
              <div key={idx} className="layer-item" style={{ backgroundColor: layer.color }}>
                <span className="layer-icon">{layer.icon}</span>
                <span className="layer-name">{layer.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* State Description Panel */}
      <div className="state-description">
        <div className="description-card" style={{ backgroundColor: states[activeState].color }}>
          <div className="card-icon">{states[activeState].icon}</div>
          <h2>{states[activeState].title}</h2>
          {states[activeState].subtitle && <p className="subtitle">{states[activeState].subtitle}</p>}
          <p>{states[activeState].description}</p>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="controls">
        <button className="control-btn" onClick={() => handleStateChange('healthy')}>
          ← Back to Healthy
        </button>
        <button className="control-btn" onClick={() => handleStateChange('resolved')}>
          Resolution Path →
        </button>
        <button className="control-btn" onClick={() => handleStateChange('chronic')}>
          Chronic Path →
        </button>
      </div>
    </div>
  );
};

export default InflammationDiagram;