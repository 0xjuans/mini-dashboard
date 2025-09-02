import React from 'react';
import Dashboard from './components/ui/Dashboard';
import './assets/styles/App.css';

function App() {
  return (
    <div className="App">
      {/* Fondo animado con blobs */}
      <div className="background">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>
      
      {/* Componente Dashboard */}
      <Dashboard />
    </div>
  );
}

export default App;
