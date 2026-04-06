const chemicals = [
  // Acids
  { id: 'hcl', name: 'Hydrochloric Acid', formula: 'HCl', color: '#e8f4f8', state: 'aqueous', hazard: 'corrosive', description: 'Strong acid used in many industrial processes.', molarMass: 36.46, pH: 1, category: 'Acid' },
  { id: 'h2so4', name: 'Sulfuric Acid', formula: 'H₂SO₄', color: '#f0e8c8', state: 'liquid', hazard: 'corrosive', description: 'The most widely produced chemical in the world.', molarMass: 98.08, pH: 0, category: 'Acid' },
  { id: 'hno3', name: 'Nitric Acid', formula: 'HNO₃', color: '#ffe8a0', state: 'liquid', hazard: 'corrosive', description: 'Strong oxidizing acid.', molarMass: 63.01, pH: 1, category: 'Acid' },
  { id: 'ch3cooh', name: 'Acetic Acid', formula: 'CH₃COOH', color: '#f5f5dc', state: 'liquid', hazard: 'safe', description: 'Weak acid, main component of vinegar.', molarMass: 60.05, pH: 3, category: 'Acid' },

  // Bases
  { id: 'naoh', name: 'Sodium Hydroxide', formula: 'NaOH', color: '#e8f0ff', state: 'aqueous', hazard: 'corrosive', description: 'Strong base, commonly called caustic soda.', molarMass: 40.0, pH: 14, category: 'Base' },
  { id: 'ca_oh2', name: 'Calcium Hydroxide', formula: 'Ca(OH)₂', color: '#f0f0f0', state: 'aqueous', hazard: 'safe', description: 'Weak base, commonly known as slaked lime.', molarMass: 74.09, pH: 12, category: 'Base' },
  { id: 'nh3', name: 'Ammonia', formula: 'NH₃', color: '#e8ffe8', state: 'aqueous', hazard: 'toxic', description: 'Weak base with a pungent smell.', molarMass: 17.03, pH: 11, category: 'Base' },

  // Salts / Compounds
  { id: 'nacl', name: 'Sodium Chloride', formula: 'NaCl', color: '#ffffff', state: 'solid', hazard: 'safe', description: 'Common table salt.', molarMass: 58.44, pH: 7, category: 'Salt' },
  { id: 'agno3', name: 'Silver Nitrate', formula: 'AgNO₃', color: '#f8f8f8', state: 'aqueous', hazard: 'corrosive', description: 'Used in photography and as a chemical reagent.', molarMass: 169.87, pH: 6, category: 'Salt' },
  { id: 'cucl2', name: 'Copper(II) Chloride', formula: 'CuCl₂', color: '#4fc3c3', state: 'aqueous', hazard: 'toxic', description: 'Blue-green salt of copper.', molarMass: 134.45, pH: 5, category: 'Salt' },
  { id: 'kmno4', name: 'Potassium Permanganate', formula: 'KMnO₄', color: '#8b008b', state: 'aqueous', hazard: 'oxidizer', description: 'Deep purple oxidizing agent.', molarMass: 158.03, pH: 7, category: 'Oxidizer' },
  { id: 'nacl_solution', name: 'Sodium Chloride Solution', formula: 'NaCl(aq)', color: '#e8f4ff', state: 'aqueous', hazard: 'safe', description: 'Salt dissolved in water.', molarMass: 58.44, pH: 7, category: 'Salt' },

  // Elements
  { id: 'h2o2', name: 'Hydrogen Peroxide', formula: 'H₂O₂', color: '#e0f7fa', state: 'liquid', hazard: 'oxidizer', description: 'Common antiseptic and bleaching agent.', molarMass: 34.01, pH: 4.5, category: 'Oxidizer' },
  { id: 'h2o', name: 'Water', formula: 'H₂O', color: '#add8e6', state: 'liquid', hazard: 'safe', description: 'Universal solvent.', molarMass: 18.02, pH: 7, category: 'Solvent' },
  { id: 'ethanol', name: 'Ethanol', formula: 'C₂H₅OH', color: '#f0f8e8', state: 'liquid', hazard: 'flammable', description: 'Common alcohol used as solvent and fuel.', molarMass: 46.07, pH: 7, category: 'Organic' },
  { id: 'na', name: 'Sodium Metal', formula: 'Na', color: '#d4c9a8', state: 'solid', hazard: 'flammable', description: 'Highly reactive alkali metal.', molarMass: 22.99, pH: null, category: 'Metal' },
  { id: 'fe', name: 'Iron Powder', formula: 'Fe', color: '#8a8a8a', state: 'solid', hazard: 'flammable', description: 'Metallic iron in powder form.', molarMass: 55.85, pH: null, category: 'Metal' },
  { id: 'phenolphthalein', name: 'Phenolphthalein', formula: 'C₂₀H₁₄O₄', color: '#fff0f5', state: 'liquid', hazard: 'safe', description: 'pH indicator that turns pink in basic solutions.', molarMass: 318.32, pH: null, category: 'Indicator' },
  { id: 'universal_indicator', name: 'Universal Indicator', formula: 'Indicator Mix', color: '#90ee90', state: 'liquid', hazard: 'safe', description: 'Changes color across the pH spectrum.', molarMass: null, pH: null, category: 'Indicator' },
  { id: 'cuso4', name: 'Copper Sulfate', formula: 'CuSO₄', color: '#1e90ff', state: 'aqueous', hazard: 'toxic', description: 'Bright blue copper salt.', molarMass: 159.61, pH: 4, category: 'Salt' },
];

const reactions = [
  // Acid + Base neutralizations
  {
    reactants: ['hcl', 'naoh'],
    reactionKey: 'hcl+naoh',
    products: [{ name: 'Sodium Chloride', formula: 'NaCl + H₂O', color: '#e8f0ff', state: 'aqueous' }],
    type: 'acid-base',
    description: 'Neutralization reaction: HCl + NaOH → NaCl + H₂O. The acid and base cancel each other out to form salt and water.',
    equation: 'HCl + NaOH → NaCl + H₂O',
    effects: { colorChange: '#e0f0ff', gasProduced: false, precipitate: false, exothermic: true, bubbles: false },
    safetyWarning: 'Exothermic reaction — heat generated',
    energyChange: -57.1,
    difficulty: 'easy'
  },
  {
    reactants: ['h2so4', 'naoh'],
    reactionKey: 'h2so4+naoh',
    products: [{ name: 'Sodium Sulfate', formula: 'Na₂SO₄ + H₂O', color: '#f0f0f0', state: 'aqueous' }],
    type: 'acid-base',
    description: 'H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O. Strong acid-base neutralization producing sodium sulfate.',
    equation: 'H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O',
    effects: { colorChange: '#f0f8ff', exothermic: true, bubbles: false },
    energyChange: -114,
    difficulty: 'easy'
  },
  {
    reactants: ['ch3cooh', 'naoh'],
    reactionKey: 'ch3cooh+naoh',
    products: [{ name: 'Sodium Acetate', formula: 'CH₃COONa + H₂O', color: '#f8f8ff', state: 'aqueous' }],
    type: 'acid-base',
    description: 'Weak acid reacts with strong base to form sodium acetate — used in hand warmers!',
    equation: 'CH₃COOH + NaOH → CH₃COONa + H₂O',
    effects: { colorChange: '#f0f8ff', exothermic: true },
    energyChange: -55.8,
    difficulty: 'easy'
  },

  // Precipitations
  {
    reactants: ['agno3', 'nacl'],
    reactionKey: 'agno3+nacl',
    products: [{ name: 'Silver Chloride', formula: 'AgCl↓ + NaNO₃', color: '#fffafa', state: 'solid' }],
    type: 'precipitation',
    description: 'AgNO₃ + NaCl → AgCl↓ + NaNO₃. White precipitate of silver chloride forms instantly — classic test for chloride ions!',
    equation: 'AgNO₃ + NaCl → AgCl↓ + NaNO₃',
    effects: { colorChange: '#f5f5f5', precipitate: true, bubbles: false },
    safetyWarning: 'Silver nitrate stains skin brown',
    difficulty: 'easy'
  },
  {
    reactants: ['cuso4', 'naoh'],
    reactionKey: 'cuso4+naoh',
    products: [{ name: 'Copper Hydroxide', formula: 'Cu(OH)₂↓', color: '#4169e1', state: 'solid' }],
    type: 'precipitation',
    description: 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄. Striking blue precipitate of copper hydroxide!',
    equation: 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄',
    effects: { colorChange: '#4169e1', precipitate: true, glow: false },
    difficulty: 'medium'
  },

  // Spectacular reactions
  {
    reactants: ['na', 'h2o'],
    reactionKey: 'na+h2o',
    products: [{ name: 'Sodium Hydroxide + H₂', formula: 'NaOH + H₂↑', color: '#e8f0ff', state: 'aqueous' }],
    type: 'redox',
    description: '2Na + 2H₂O → 2NaOH + H₂↑. DANGER! Sodium reacts violently with water, producing hydrogen gas and heat — may ignite!',
    equation: '2Na + 2H₂O → 2NaOH + H₂↑',
    effects: { colorChange: '#ff6600', gasProduced: true, exothermic: true, explosion: true, flame: true, bubbles: true, smoke: true },
    safetyWarning: '⚠️ EXTREMELY DANGEROUS — Violent reaction!',
    energyChange: -367,
    difficulty: 'hard'
  },
  {
    reactants: ['h2o2', 'kmno4'],
    reactionKey: 'h2o2+kmno4',
    products: [{ name: 'Oxygen + Water + MnO₂', formula: 'O₂↑ + H₂O + MnO₂', color: '#8b008b', state: 'gas' }],
    type: 'redox',
    description: 'H₂O₂ is rapidly decomposed by KMnO₄. Produces a dramatic gush of oxygen gas — "elephant toothpaste" style!',
    equation: '5H₂O₂ + 2KMnO₄ + 3H₂SO₄ → 5O₂↑ + 2MnSO₄ + K₂SO₄ + 8H₂O',
    effects: { colorChange: '#ff69b4', gasProduced: true, exothermic: true, glow: true, bubbles: true, smoke: true },
    safetyWarning: '⚠️ High concentration H₂O₂ is hazardous',
    difficulty: 'hard'
  },
  {
    reactants: ['hcl', 'fe'],
    reactionKey: 'hcl+fe',
    products: [{ name: 'Iron Chloride + H₂', formula: 'FeCl₂ + H₂↑', color: '#90ee90', state: 'aqueous' }],
    type: 'redox',
    description: 'Fe + 2HCl → FeCl₂ + H₂↑. Iron dissolves in hydrochloric acid releasing hydrogen gas bubbles.',
    equation: 'Fe + 2HCl → FeCl₂ + H₂↑',
    effects: { colorChange: '#90ee90', gasProduced: true, bubbles: true },
    difficulty: 'medium'
  },

  // Indicator reactions
  {
    reactants: ['phenolphthalein', 'naoh'],
    reactionKey: 'naoh+phenolphthalein',
    products: [{ name: 'Pink Phenolphthalein', formula: 'Indicator (basic form)', color: '#ff69b4', state: 'liquid' }],
    type: 'acid-base',
    description: 'Phenolphthalein turns vivid pink/magenta in basic (alkaline) conditions. pH > 8.2 triggers the color change.',
    equation: 'Indicator (colorless) + base → Indicator (pink)',
    effects: { colorChange: '#ff69b4', glow: true },
    difficulty: 'easy'
  },
  {
    reactants: ['phenolphthalein', 'hcl'],
    reactionKey: 'hcl+phenolphthalein',
    products: [{ name: 'Colorless Phenolphthalein', formula: 'Indicator (acid form)', color: '#f5f5f5', state: 'liquid' }],
    type: 'acid-base',
    description: 'Phenolphthalein remains colorless in acidic conditions. No visible change.',
    equation: 'Indicator (colorless) + acid → No change',
    effects: { colorChange: '#f0f0f0' },
    difficulty: 'easy'
  },
  {
    reactants: ['universal_indicator', 'hcl'],
    reactionKey: 'hcl+universal_indicator',
    products: [{ name: 'Red Solution', formula: 'pH ~1', color: '#ff2200', state: 'liquid' }],
    type: 'acid-base',
    description: 'Universal indicator turns bright red in strongly acidic solutions (pH 1–3).',
    equation: 'Indicator + strong acid → Red (pH 1)',
    effects: { colorChange: '#ff2200', glow: true },
    difficulty: 'easy'
  },
  {
    reactants: ['universal_indicator', 'naoh'],
    reactionKey: 'naoh+universal_indicator',
    products: [{ name: 'Purple Solution', formula: 'pH ~14', color: '#8b00ff', state: 'liquid' }],
    type: 'acid-base',
    description: 'Universal indicator turns deep purple in strongly basic solutions (pH 11–14).',
    equation: 'Indicator + strong base → Purple (pH 14)',
    effects: { colorChange: '#8b00ff', glow: true },
    difficulty: 'easy'
  },
  {
    reactants: ['universal_indicator', 'h2o'],
    reactionKey: 'h2o+universal_indicator',
    products: [{ name: 'Green Solution', formula: 'pH 7', color: '#00c853', state: 'liquid' }],
    type: 'acid-base',
    description: 'Universal indicator turns green in neutral water (pH 7).',
    equation: 'Indicator + water → Green (pH 7)',
    effects: { colorChange: '#00c853', glow: true },
    difficulty: 'easy'
  },

  // Combustion
  {
    reactants: ['ethanol', 'kmno4'],
    reactionKey: 'ethanol+kmno4',
    products: [{ name: 'CO₂ + H₂O', formula: 'CO₂ + H₂O', color: '#888888', state: 'gas' }],
    type: 'combustion',
    description: 'Ethanol is oxidized by potassium permanganate. Color changes from purple to brown as MnO₂ forms.',
    equation: 'C₂H₅OH + 2KMnO₄ → CH₃COOH + 2MnO₂↓ + 2KOH',
    effects: { colorChange: '#8b4513', exothermic: true, flame: true, smoke: true },
    safetyWarning: 'Highly exothermic — potential fire hazard',
    energyChange: -1366,
    difficulty: 'hard'
  },

  // No-reaction cases
  {
    reactants: ['nacl', 'h2o'],
    reactionKey: 'h2o+nacl',
    products: [{ name: 'Saline Solution', formula: 'NaCl(aq)', color: '#add8e6', state: 'aqueous' }],
    type: 'no-reaction',
    description: 'NaCl simply dissolves in water — no chemical reaction, just dissolution. Produces clear saline solution.',
    equation: 'NaCl(s) + H₂O(l) → Na⁺(aq) + Cl⁻(aq)',
    effects: { colorChange: '#d0e8f8' },
    difficulty: 'easy'
  },
  {
    reactants: ['h2o', 'ethanol'],
    reactionKey: 'ethanol+h2o',
    products: [{ name: 'Aqueous Ethanol', formula: 'C₂H₅OH(aq)', color: '#e8f4e8', state: 'liquid' }],
    type: 'no-reaction',
    description: 'Ethanol and water are miscible — they mix completely without any chemical reaction.',
    equation: 'C₂H₅OH + H₂O → Solution (no reaction)',
    effects: { colorChange: '#e8f4e8' },
    difficulty: 'easy'
  }
];

module.exports = { chemicals, reactions };
