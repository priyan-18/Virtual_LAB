import React from 'react';
import { useLab } from '../context/LabContext';
import './ReactionPanel.css';

const TYPE_CONFIG = {
  'acid-base':     { icon: '⚖️', label: 'Acid-Base',     color: '#4488ff' },
  'combustion':    { icon: '🔥', label: 'Combustion',    color: '#ff6600' },
  'precipitation': { icon: '🌨️', label: 'Precipitation', color: '#ffd700' },
  'redox':         { icon: '⚡', label: 'Redox',         color: '#ff44aa' },
  'decomposition': { icon: '💥', label: 'Decomposition', color: '#ff4444' },
  'synthesis':     { icon: '🔗', label: 'Synthesis',     color: '#00ff88' },
  'explosive':     { icon: '💣', label: 'Explosive',     color: '#ff2200' },
  'no-reaction':   { icon: '🚫', label: 'No Reaction',   color: '#888888' },
};

const EFFECT_LABELS = {
  exothermic:   { label: 'Exothermic', icon: '🌡️+', color: '#ff6600' },
  endothermic:  { label: 'Endothermic', icon: '🌡️-', color: '#44aaff' },
  gasProduced:  { label: 'Gas Produced', icon: '💨', color: '#00ff88' },
  precipitate:  { label: 'Precipitate', icon: '🌨️', color: '#ffd700' },
  explosion:    { label: 'EXPLOSION!', icon: '💥', color: '#ff2200' },
  glow:         { label: 'Luminescent', icon: '✨', color: '#ffff00' },
  smoke:        { label: 'Smoke', icon: '💭', color: '#aaaaaa' },
  bubbles:      { label: 'Bubbles', icon: '🫧', color: '#88ddff' },
  flame:        { label: 'Flame', icon: '🔥', color: '#ff8800' },
};

export default function ReactionPanel() {
  const { state } = useLab();
  const { reactionResult, isMixing, selectedChemicals } = state;

  if (isMixing) {
    return (
      <div className="reaction-panel">
        <div className="reaction-loading">
          <div className="reaction-spinner">
            <div className="spinner-ring"></div>
            <div className="spinner-ring delay"></div>
            <span className="spinner-icon">⚗️</span>
          </div>
          <p className="loading-text">Analyzing chemical reaction...</p>
          <div className="loading-steps">
            <span className="step active">Identifying reactants</span>
            <span className="step">Checking reaction database</span>
            <span className="step">Computing products</span>
          </div>
        </div>
      </div>
    );
  }

  if (!reactionResult) {
    return (
      <div className="reaction-panel">
        <div className="reaction-empty">
          <div className="empty-icon">📊</div>
          <h3>Reaction Results</h3>
          <p>Mix chemicals to see the reaction analysis here.</p>
          <div className="tips">
            <p>💡 Try: HCl + NaOH for a classic neutralization</p>
            <p>💡 Try: Na + H₂O for a dramatic reaction!</p>
            <p>💡 Try: AgNO₃ + NaCl for precipitation</p>
          </div>
        </div>
      </div>
    );
  }

  const typeConfig = TYPE_CONFIG[reactionResult.type] || TYPE_CONFIG['no-reaction'];
  const activeEffects = Object.entries(reactionResult.effects || {})
    .filter(([k, v]) => v === true && EFFECT_LABELS[k]);

  return (
    <div className={`reaction-panel ${reactionResult.effects?.explosion ? 'explosion-bg' : ''}`}>
      <div className="reaction-result">
        {/* Reaction Type Badge */}
        <div className="result-header">
          <div className="type-badge" style={{ borderColor: typeConfig.color, color: typeConfig.color }}>
            <span>{typeConfig.icon}</span>
            <span>{typeConfig.label} Reaction</span>
          </div>
          {reactionResult.found && (
            <div className="difficulty-badge difficulty-{reactionResult.difficulty}">
              {reactionResult.difficulty === 'hard' ? '🔴' : reactionResult.difficulty === 'medium' ? '🟡' : '🟢'}
              {reactionResult.difficulty}
            </div>
          )}
        </div>

        {/* Safety Warning */}
        {reactionResult.safetyWarning && (
          <div className="safety-warning">
            <span>⚠️</span>
            <span>{reactionResult.safetyWarning}</span>
          </div>
        )}

        {/* Chemical Equation */}
        {reactionResult.equation && reactionResult.equation !== 'No reaction' && (
          <div className="equation-box">
            <span className="equation-label">Equation</span>
            <div className="equation-text">{reactionResult.equation}</div>
          </div>
        )}

        {/* Description */}
        <div className="description-box">
          <p className="description-text">{reactionResult.description}</p>
        </div>

        {/* Active Effects */}
        {activeEffects.length > 0 && (
          <div className="effects-row">
            <span className="effects-label">Observable Effects:</span>
            <div className="effects-chips">
              {activeEffects.map(([key]) => (
                <span
                  key={key}
                  className="effect-chip"
                  style={{ borderColor: EFFECT_LABELS[key].color, color: EFFECT_LABELS[key].color }}
                >
                  {EFFECT_LABELS[key].icon} {EFFECT_LABELS[key].label}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Products */}
        {reactionResult.products && reactionResult.products.length > 0 && (
          <div className="products-section">
            <span className="products-label">Products Formed:</span>
            <div className="products-list">
              {reactionResult.products.map((p, i) => (
                <div key={i} className="product-item">
                  <div className="product-swatch" style={{ background: p.color }}></div>
                  <div>
                    <div className="product-name">{p.name}</div>
                    <div className="product-formula">{p.formula}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Energy Change */}
        {reactionResult.energyChange && (
          <div className="energy-row">
            <span className="energy-label">ΔH</span>
            <span className={`energy-value ${reactionResult.energyChange < 0 ? 'exo' : 'endo'}`}>
              {reactionResult.energyChange} kJ/mol
              {reactionResult.energyChange < 0 ? ' (heat released)' : ' (heat absorbed)'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
