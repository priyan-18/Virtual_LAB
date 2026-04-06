import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { LabProvider } from './context/LabContext';
import LabLayout from './components/LabLayout';
import './App.css';

function App() {
  return (
    <LabProvider>
      <div className="App">
        <LabLayout />
        <ToastContainer
          position="bottom-right"
          autoClose={3000}
          hideProgressBar={false}
          theme="dark"
          toastStyle={{ background: '#1a1f35', border: '1px solid #2a3050', color: '#e0e8ff' }}
        />
      </div>
    </LabProvider>
  );
}

export default App;
