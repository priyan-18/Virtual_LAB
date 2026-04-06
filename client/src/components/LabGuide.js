import React, { useState } from 'react';
import './LabGuide.css';

const GUIDE_SECTIONS = [
  {
    id: 'getting-started',
    title: '🚀 Getting Started',
    content: [
      { heading: 'How to Use the Virtual Lab', text: 'This interactive simulator lets you mix virtual chemicals and observe realistic reaction outcomes — all safely from your browser.' },
      { heading: '1. Select Chemicals', text: 'Browse the Chemical Shelf on the left. Click any chemical to add it to your beaker. You can add up to 4 chemicals at once. Click again to remove a chemical.' },
      { heading: '2. Mix & Observe', text: 'Once you have 2 or more chemicals selected, click the "⚡ Mix Chemicals" button. The reaction engine will analyze the combination and display results.' },
      { heading: '3. Review Results', text: 'The Reaction Panel shows you the reaction type, balanced equation, description, observable effects, and products formed.' },
      { heading: '4. Track History', text: 'All your experiments are saved in the History tab for this session. Use it to review and compare reactions.' },
    ]
  },
  {
    id: 'reaction-types',
    title: '⚗️ Reaction Types',
    content: [
      { heading: '⚖️ Acid-Base (Neutralization)', text: 'Acids and bases react to form salt and water. Example: HCl + NaOH → NaCl + H₂O. Usually exothermic.' },
      { heading: '🌨️ Precipitation', text: 'Two soluble compounds react to form an insoluble solid (precipitate). Example: AgNO₃ + NaCl → AgCl↓ (white solid).' },
      { heading: '⚡ Redox (Oxidation-Reduction)', text: 'Electrons are transferred between reactants. Many spectacular reactions are redox. Example: Na + H₂O (violent!).' },
      { heading: '🔥 Combustion', text: 'Rapid reaction with oxygen producing heat and light. Organic compounds like ethanol undergo combustion.' },
      { heading: '🚫 No Reaction', text: 'Some chemicals simply dissolve or mix without reacting chemically. Example: NaCl in water just dissolves.' },
    ]
  },
  {
    id: 'safety',
    title: '🦺 Lab Safety',
    content: [
      { heading: 'Hazard Icons', text: '🟢 Safe — low risk | 🔥 Flammable — fire hazard | ⚠️ Corrosive — skin/eye damage | ☠️ Toxic — poisonous | ⚡ Oxidizer — accelerates combustion' },
      { heading: 'Real Lab Safety', text: 'Always wear proper PPE (gloves, goggles, lab coat). Never mix unknown chemicals. Work in a ventilated area. Know the location of safety equipment.' },
      { heading: 'Disposal', text: 'Never pour chemicals down the drain without proper neutralization. Follow your institution\'s waste disposal guidelines.' },
    ]
  },
  {
    id: 'interesting-combos',
    title: '💡 Interesting Combinations to Try',
    content: [
      { heading: 'Classic Neutralization', text: 'HCl + NaOH → Produces salt + water. Perfect introduction to acid-base chemistry.' },
      { heading: 'pH Indicator Test', text: 'Universal Indicator + HCl (red) or NaOH (purple) or H₂O (green). Watch the color spectrum!' },
      { heading: 'White Precipitate', text: 'Silver Nitrate + Sodium Chloride → Instant white AgCl precipitate. Classic chloride test!' },
      { heading: 'Blue Precipitate', text: 'Copper Sulfate + NaOH → Striking blue Cu(OH)₂ precipitate.' },
      { heading: 'Violent Reaction ⚠️', text: 'Sodium Metal + Water → Explosive! H₂ gas produced. DO NOT attempt in real life without supervision.' },
      { heading: 'Oxidation Spectacular', text: 'H₂O₂ + KMnO₄ → Rapid oxygen release! Like elephant toothpaste in real lab.' },
    ]
  },
  {
    id: 'science-concepts',
    title: '📚 Key Science Concepts',
    content: [
      { heading: 'pH Scale', text: 'pH 0-6 = Acidic (red/orange in universal indicator), pH 7 = Neutral (green), pH 8-14 = Basic/Alkaline (blue/purple).' },
      { heading: 'Exothermic vs Endothermic', text: 'Exothermic reactions release heat (ΔH < 0). Endothermic reactions absorb heat (ΔH > 0). Neutralization is typically exothermic.' },
      { heading: 'Conservation of Mass', text: 'In any chemical reaction, atoms are neither created nor destroyed — they are rearranged. This is why equations must be balanced.' },
      { heading: 'Solubility Rules', text: 'Most nitrates are soluble; most chlorides are soluble (except AgCl, PbCl₂); most sulfates are soluble (except BaSO₄, PbSO₄).' },
    ]
  }
];

export default function LabGuide() {
  const [active, setActive] = useState('getting-started');
  const section = GUIDE_SECTIONS.find(s => s.id === active);

  return (
    <div className="guide-page">
      <div className="guide-sidebar">
        <h2 className="guide-title">📖 Lab Guide</h2>
        <nav className="guide-nav">
          {GUIDE_SECTIONS.map(s => (
            <button
              key={s.id}
              className={`guide-nav-btn ${active === s.id ? 'active' : ''}`}
              onClick={() => setActive(s.id)}
            >
              {s.title}
            </button>
          ))}
        </nav>
      </div>
      <div className="guide-content">
        {section && (
          <>
            <h3 className="section-title">{section.title}</h3>
            <div className="section-items">
              {section.content.map((item, i) => (
                <div key={i} className="guide-item">
                  <h4 className="item-heading">{item.heading}</h4>
                  <p className="item-text">{item.text}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
