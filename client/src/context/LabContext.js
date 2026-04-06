import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const LabContext = createContext();

const initialState = {
  chemicals: [],
  selectedChemicals: [],
  reactionResult: null,
  reactionHistory: [],
  isLoading: false,
  isMixing: false,
  error: null,
  sessionId: uuidv4(),
  studentName: 'Student',
  activeView: 'lab', // 'lab' | 'history' | 'guide'
  searchQuery: '',
  filterCategory: 'All',
};

function labReducer(state, action) {
  switch (action.type) {
    case 'SET_CHEMICALS': return { ...state, chemicals: action.payload };
    case 'SET_LOADING': return { ...state, isLoading: action.payload };
    case 'SET_MIXING': return { ...state, isMixing: action.payload };
    case 'SET_ERROR': return { ...state, error: action.payload };
    case 'ADD_CHEMICAL':
      if (state.selectedChemicals.length >= 4) return state;
      if (state.selectedChemicals.find(c => c.id === action.payload.id)) return state;
      return { ...state, selectedChemicals: [...state.selectedChemicals, action.payload] };
    case 'REMOVE_CHEMICAL':
      return { ...state, selectedChemicals: state.selectedChemicals.filter(c => c.id !== action.payload) };
    case 'CLEAR_BEAKER':
      return { ...state, selectedChemicals: [], reactionResult: null };
    case 'SET_REACTION': return { ...state, reactionResult: action.payload };
    case 'ADD_TO_HISTORY':
      return { ...state, reactionHistory: [action.payload, ...state.reactionHistory].slice(0, 30) };
    case 'SET_ACTIVE_VIEW': return { ...state, activeView: action.payload };
    case 'SET_SEARCH': return { ...state, searchQuery: action.payload };
    case 'SET_FILTER': return { ...state, filterCategory: action.payload };
    case 'SET_STUDENT_NAME': return { ...state, studentName: action.payload };
    default: return state;
  }
}

export function LabProvider({ children }) {
  const [state, dispatch] = useReducer(labReducer, initialState);

  useEffect(() => {
    fetchChemicals();
  }, []);

  async function fetchChemicals() {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const res = await fetch('/api/chemicals');
      const json = await res.json();
      if (json.success) dispatch({ type: 'SET_CHEMICALS', payload: json.data });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load chemicals. Check server.' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }

  async function mixChemicals() {
    if (state.selectedChemicals.length < 2) return;
    dispatch({ type: 'SET_MIXING', payload: true });

    // Dramatic delay for effect
    await new Promise(r => setTimeout(r, 1800));

    try {
      const res = await fetch('/api/reactions/mix', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chemicalIds: state.selectedChemicals.map(c => c.id) })
      });
      const json = await res.json();
      if (json.success) {
        dispatch({ type: 'SET_REACTION', payload: json.data });
        const historyEntry = {
          id: uuidv4(),
          chemicals: state.selectedChemicals,
          result: json.data,
          timestamp: new Date().toISOString()
        };
        dispatch({ type: 'ADD_TO_HISTORY', payload: historyEntry });

        // Log to backend
        fetch('/api/experiments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId: state.sessionId,
            studentName: state.studentName,
            chemicals: state.selectedChemicals.map(c => c.id),
            reactionResult: json.data
          })
        }).catch(() => {});
      }
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: 'Reaction engine error!' });
    } finally {
      dispatch({ type: 'SET_MIXING', payload: false });
    }
  }

  return (
    <LabContext.Provider value={{ state, dispatch, mixChemicals }}>
      {children}
    </LabContext.Provider>
  );
}

export const useLab = () => useContext(LabContext);
