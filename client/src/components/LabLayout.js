import React from 'react';
import { useLab } from '../context/LabContext';
import Header from './Header';
import ChemicalShelf from './ChemicalShelf';
import Beaker from './Beaker';
import ReactionPanel from './ReactionPanel';
import ExperimentHistory from './ExperimentHistory';
import LabGuide from './LabGuide';
import './LabLayout.css';

export default function LabLayout() {
  const { state } = useLab();

  return (
    <div className="lab-layout">
      <Header />
      <nav className="lab-nav">
        <NavBtn view="lab" label="🔬 Lab" />
        <NavBtn view="history" label="📋 History" />
        <NavBtn view="guide" label="📖 Guide" />
      </nav>

      <main className="lab-main">
        {state.activeView === 'lab' && (
          <div className="lab-workspace">
            <aside className="chemical-shelf-panel">
              <ChemicalShelf />
            </aside>
            <section className="experiment-area">
              <Beaker />
              <ReactionPanel />
            </section>
          </div>
        )}
        {state.activeView === 'history' && <ExperimentHistory />}
        {state.activeView === 'guide' && <LabGuide />}
      </main>
    </div>
  );
}

function NavBtn({ view, label }) {
  const { state, dispatch } = useLab();
  const active = state.activeView === view;
  return (
    <button
      className={`nav-btn ${active ? 'active' : ''}`}
      onClick={() => dispatch({ type: 'SET_ACTIVE_VIEW', payload: view })}
    >
      {label}
    </button>
  );
}
