import React, { useEffect, useRef, useState } from 'react';
import { useLab } from '../context/LabContext';
import { toast } from 'react-toastify';
import './Beaker.css';

export default function Beaker() {
  const { state, dispatch, mixChemicals } = useLab();
  const { selectedChemicals, isMixing, reactionResult } = state;
  const [bubbles, setBubbles] = useState([]);
  const bubblesRef = useRef(null);

  useEffect(() => {
    if (isMixing) {
      const interval = setInterval(() => {
        setBubbles(prev => [
          ...prev.slice(-20),
          { id: Date.now(), x: Math.random() * 80 + 10, size: Math.random() * 10 + 4 }
        ]);
      }, 120);
      return () => clearInterval(interval);
    } else {
      setBubbles([]);
    }
  }, [isMixing]);

  const handleMix = async () => {
    if (selectedChemicals.length < 2) {
      toast.warning('Add at least 2 chemicals to mix!');
      return;
    }
    await mixChemicals();
  };

  const handleClear = () => {
    dispatch({ type: 'CLEAR_BEAKER' });
  };

  const reactionColor = reactionResult?.effects?.colorChange || getBlendedColor(selectedChemicals);
  const isExplosive = reactionResult?.effects?.explosion;
  const hasGlow = reactionResult?.effects?.glow;

  return (
    <div className="beaker-section">
      <div className="beaker-header">
        <h2 className="beaker-title">🧪 Experiment Beaker</h2>
        <span className="beaker-hint">Select 2–4 chemicals from the shelf</span>
      </div>

      <div className="beaker-stage">
        {/* Dropped chemicals row */}
        <div className="selected-chemicals">
          {selectedChemicals.map((chem, i) => (
            <div key={chem.id} className="dropped-chem" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="dropped-vial" style={{ background: chem.color }}>
                <span>{chem.formula}</span>
              </div>
              <div className="dropped-name">{chem.name}</div>
              <button
                className="remove-chem"
                onClick={() => dispatch({ type: 'REMOVE_CHEMICAL', payload: chem.id })}
                title="Remove"
              >✕</button>
            </div>
          ))}
          {selectedChemicals.length === 0 && (
            <div className="empty-beaker-hint">
              <span>👆</span>
              <p>Click chemicals from the shelf to add them here</p>
            </div>
          )}
          {selectedChemicals.length > 0 && selectedChemicals.length < 4 && (
            <div className="add-more-slot">
              <span>+</span>
              <span>Add more</span>
            </div>
          )}
        </div>

        {/* The Beaker Visual */}
        <div className={`beaker-container ${isMixing ? 'shaking' : ''} ${isExplosive ? 'explosive' : ''}`}>
          <svg className="beaker-svg" viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
            {/* Beaker glass */}
            <defs>
              <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
                <stop offset="40%" stopColor="rgba(255,255,255,0.02)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.06)" />
              </linearGradient>
              <clipPath id="liquidClip">
                <rect x="20" y="60" width="160" height="160" rx="2" />
              </clipPath>
            </defs>

            {/* Liquid fill */}
            {selectedChemicals.length > 0 && (
              <g clipPath="url(#liquidClip)">
                <rect
                  x="20" y="120" width="160" height="100"
                  fill={reactionColor}
                  opacity={isMixing ? 0.9 : 0.75}
                  className={`liquid-fill ${isMixing ? 'liquid-mixing' : ''} ${hasGlow ? 'liquid-glow' : ''}`}
                />
                {/* Surface wave */}
                <path
                  d={`M20,120 Q60,${isMixing ? 110 : 118} 100,120 Q140,${isMixing ? 130 : 122} 180,120 L180,125 Q140,${isMixing ? 135 : 127} 100,125 Q60,${isMixing ? 115 : 123} 20,125 Z`}
                  fill={reactionColor}
                  opacity={0.9}
                  className={isMixing ? 'wave-mixing' : ''}
                />
                {/* Bubbles inside beaker */}
                {isMixing && bubbles.map(b => (
                  <circle
                    key={b.id}
                    cx={b.x + 20}
                    cy={230}
                    r={b.size / 2}
                    fill="rgba(255,255,255,0.4)"
                    className="bubble-rise"
                  />
                ))}
              </g>
            )}

            {/* Beaker outline */}
            <path
              d="M60,20 L60,80 L15,200 Q12,215 20,220 L180,220 Q188,215 185,200 L140,80 L140,20 Z"
              fill="url(#glassGrad)"
              stroke="rgba(100,160,255,0.4)"
              strokeWidth="1.5"
            />
            {/* Spout */}
            <rect x="58" y="18" width="84" height="8" rx="3"
              fill="rgba(100,160,255,0.2)" stroke="rgba(100,160,255,0.4)" strokeWidth="1" />
            {/* Measurement lines */}
            {[160, 140, 120, 100].map((y, i) => (
              <g key={i}>
                <line x1="22" y1={y + 60} x2="34" y2={y + 60} stroke="rgba(100,160,255,0.25)" strokeWidth="1" />
                <text x="36" y={y + 64} fill="rgba(100,160,255,0.3)" fontSize="8" fontFamily="Space Mono">{(i + 1) * 25}mL</text>
              </g>
            ))}
            {/* Glass shine */}
            <path d="M65,25 L65,85 L25,190" stroke="rgba(255,255,255,0.12)" strokeWidth="3" fill="none" strokeLinecap="round" />
          </svg>

          {/* Reaction effects overlay */}
          {isMixing && (
            <div className="mixing-effects">
              <div className="steam steam-1">💨</div>
              <div className="steam steam-2">💨</div>
              <div className="mixing-label">Reacting...</div>
            </div>
          )}
          {reactionResult?.effects?.flame && !isMixing && (
            <div className="flame-effect">🔥</div>
          )}
          {reactionResult?.effects?.smoke && !isMixing && (
            <div className="smoke-effect">💨</div>
          )}
          {reactionResult?.effects?.precipitate && !isMixing && (
            <div className="precipitate-label">↓ Precipitate</div>
          )}
          {reactionResult?.effects?.gasProduced && !isMixing && (
            <div className="gas-label">↑ Gas Released</div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="beaker-actions">
          <button
            className={`mix-btn ${selectedChemicals.length >= 2 ? 'ready' : 'disabled'} ${isMixing ? 'mixing' : ''}`}
            onClick={handleMix}
            disabled={isMixing || selectedChemicals.length < 2}
          >
            {isMixing ? (
              <><span className="spin">⚗️</span> Reacting...</>
            ) : (
              <><span>⚡</span> Mix Chemicals</>
            )}
          </button>
          <button className="clear-btn" onClick={handleClear} disabled={isMixing}>
            🗑️ Clear Beaker
          </button>
        </div>
      </div>
    </div>
  );
}

function getBlendedColor(chemicals) {
  if (!chemicals.length) return '#1a2840';
  if (chemicals.length === 1) return chemicals[0].color;
  return '#2a4a6a';
}
