import React, { useMemo } from 'react';
import { useLab } from '../context/LabContext';
import './ChemicalShelf.css';

const CATEGORIES = ['All', 'Acid', 'Base', 'Salt', 'Oxidizer', 'Organic', 'Solvent', 'Indicator', 'Metal'];

const HAZARD_ICONS = {
  safe: '🟢',
  flammable: '🔥',
  corrosive: '⚠️',
  toxic: '☠️',
  oxidizer: '⚡'
};

const STATE_ICONS = {
  liquid: '💧',
  solid: '🟫',
  gas: '💨',
  aqueous: '🌊'
};

export default function ChemicalShelf() {
  const { state, dispatch } = useLab();

  const filtered = useMemo(() => {
    return state.chemicals.filter(c => {
      const matchCat = state.filterCategory === 'All' || c.category === state.filterCategory;
      const matchSearch = !state.searchQuery ||
        c.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        c.formula.toLowerCase().includes(state.searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [state.chemicals, state.filterCategory, state.searchQuery]);

  const isSelected = (id) => state.selectedChemicals.some(c => c.id === id);
  const isFull = state.selectedChemicals.length >= 4;

  const handleClick = (chem) => {
    if (isSelected(chem.id)) {
      dispatch({ type: 'REMOVE_CHEMICAL', payload: chem.id });
    } else if (!isFull) {
      dispatch({ type: 'ADD_CHEMICAL', payload: chem });
    }
  };

  return (
    <div className="chemical-shelf">
      <div className="shelf-header">
        <h2 className="shelf-title">Chemical Shelf</h2>
        <span className="shelf-count">{state.chemicals.length} reagents</span>
      </div>

      <div className="search-box">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          placeholder="Search chemicals..."
          value={state.searchQuery}
          onChange={e => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
        />
        {state.searchQuery && (
          <button className="clear-search" onClick={() => dispatch({ type: 'SET_SEARCH', payload: '' })}>✕</button>
        )}
      </div>

      <div className="category-filters">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`cat-btn ${state.filterCategory === cat ? 'active' : ''}`}
            onClick={() => dispatch({ type: 'SET_FILTER', payload: cat })}
          >
            {cat}
          </button>
        ))}
      </div>

      {isFull && (
        <div className="shelf-warning">⚗️ Beaker full — remove a chemical first</div>
      )}

      <div className="chemicals-list">
        {state.isLoading ? (
          <div className="loading-chemicals">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="chem-skeleton" style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="no-results">No chemicals found</div>
        ) : (
          filtered.map(chem => (
            <ChemicalCard
              key={chem.id}
              chem={chem}
              selected={isSelected(chem.id)}
              disabled={isFull && !isSelected(chem.id)}
              onClick={() => handleClick(chem)}
            />
          ))
        )}
      </div>
    </div>
  );
}

function ChemicalCard({ chem, selected, disabled, onClick }) {
  return (
    <div
      className={`chem-card ${selected ? 'selected' : ''} ${disabled ? 'disabled' : ''}`}
      onClick={onClick}
      title={chem.description}
    >
      <div className="chem-vial" style={{ background: chem.color }}>
        <span className="chem-state-icon">{STATE_ICONS[chem.state]}</span>
      </div>
      <div className="chem-info">
        <div className="chem-name">{chem.name}</div>
        <div className="chem-formula">{chem.formula}</div>
        <div className="chem-meta">
          <span className="chem-category">{chem.category}</span>
          {chem.pH !== null && chem.pH !== undefined && (
            <span className="chem-ph" style={{ color: getPHColor(chem.pH) }}>pH {chem.pH}</span>
          )}
        </div>
      </div>
      <div className="chem-hazard" title={chem.hazard}>{HAZARD_ICONS[chem.hazard]}</div>
      {selected && <div className="selected-badge">✓</div>}
    </div>
  );
}

function getPHColor(pH) {
  if (pH <= 3) return '#ff4444';
  if (pH <= 6) return '#ffaa00';
  if (pH === 7) return '#00ff88';
  if (pH <= 10) return '#44aaff';
  return '#aa44ff';
}
