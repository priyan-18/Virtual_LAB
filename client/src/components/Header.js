import React, { useState } from 'react';
import { useLab } from '../context/LabContext';
import './Header.css';

export default function Header() {
  const { state, dispatch } = useLab();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(state.studentName);

  const handleSave = () => {
    dispatch({ type: 'SET_STUDENT_NAME', payload: name });
    setEditing(false);
  };

  return (
    <header className="lab-header">
      <div className="header-brand">
        <div className="header-logo">
          <span className="logo-icon">⚗️</span>
          <div>
            <h1 className="header-title">Virtual Science Lab</h1>
            <p className="header-subtitle">Interactive Chemistry Simulator</p>
          </div>
        </div>
      </div>

      <div className="header-center">
        <div className="status-indicators">
          <span className="status-dot active"></span>
          <span className="status-text">Lab Online</span>
          <span className="divider">|</span>
          <span className="status-text">{state.chemicals.length} Chemicals Loaded</span>
          <span className="divider">|</span>
          <span className="status-text">{state.reactionHistory.length} Experiments</span>
        </div>
      </div>

      <div className="header-student">
        {editing ? (
          <div className="student-edit">
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSave()}
              autoFocus
              className="student-input"
              placeholder="Your name"
            />
            <button className="save-btn" onClick={handleSave}>✓</button>
          </div>
        ) : (
          <button className="student-name-btn" onClick={() => setEditing(true)}>
            <span className="student-avatar">👨‍🔬</span>
            <span>{state.studentName}</span>
            <span className="edit-icon">✏️</span>
          </button>
        )}
      </div>
    </header>
  );
}
