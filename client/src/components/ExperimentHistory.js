import React from 'react';
import { useLab } from '../context/LabContext';
import './ExperimentHistory.css';

export default function ExperimentHistory() {
  const { state } = useLab();
  const { reactionHistory } = state;

  if (reactionHistory.length === 0) {
    return (
      <div className="history-page">
        <div className="history-header">
          <h2>📋 Experiment History</h2>
          <p>Your completed experiments will appear here</p>
        </div>
        <div className="history-empty">
          <span>🔬</span>
          <p>No experiments yet!</p>
          <p>Head to the Lab and mix some chemicals.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="history-page">
      <div className="history-header">
        <h2>📋 Experiment History</h2>
        <span className="history-count">{reactionHistory.length} experiments this session</span>
      </div>
      <div className="history-grid">
        {reactionHistory.map((entry, i) => (
          <HistoryCard key={entry.id} entry={entry} index={i} />
        ))}
      </div>
    </div>
  );
}

function HistoryCard({ entry, index }) {
  const { result, chemicals, timestamp } = entry;
  const timeStr = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const typeColors = {
    'acid-base': '#4488ff', 'combustion': '#ff6600', 'precipitation': '#ffd700',
    'redox': '#ff44aa', 'no-reaction': '#888888', 'explosive': '#ff2200',
  };
  const color = typeColors[result.type] || '#888888';

  return (
    <div className="history-card" style={{ animationDelay: `${index * 0.05}s` }}>
      <div className="history-card-header">
        <div className="history-type" style={{ color, borderColor: color }}>
          {result.type}
        </div>
        <span className="history-time">{timeStr}</span>
      </div>
      <div className="history-chemicals">
        {chemicals.map(c => (
          <span key={c.id} className="history-chem" style={{ borderColor: c.color }}>
            {c.formula}
          </span>
        ))}
        <span className="arrow">→</span>
        {result.products?.slice(0, 1).map((p, i) => (
          <span key={i} className="history-product" style={{ color: p.color === '#ffffff' ? '#aaa' : p.color }}>
            {p.formula}
          </span>
        ))}
      </div>
      <div className="history-desc">{result.description?.slice(0, 100)}{result.description?.length > 100 ? '…' : ''}</div>
      {result.effects && (
        <div className="history-effects">
          {result.effects.exothermic && <span className="he">🌡️</span>}
          {result.effects.gasProduced && <span className="he">💨</span>}
          {result.effects.precipitate && <span className="he">🌨️</span>}
          {result.effects.explosion && <span className="he">💥</span>}
          {result.effects.glow && <span className="he">✨</span>}
          {result.effects.flame && <span className="he">🔥</span>}
        </div>
      )}
    </div>
  );
}
