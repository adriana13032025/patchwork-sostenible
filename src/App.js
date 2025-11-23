import React, { useState } from 'react';
import Home from './Home';
import Catalogo from './Catalogo';
import Donacion from './Donacion';

function App() {
  // Estado para simular la navegación entre las 3 vistas
  const [view, setView] = useState('home'); 

  const renderView = () => {
    switch (view) {
      case 'catalogo':
        return <Catalogo />;
      case 'donacion':
        return <Donacion />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="App">
      <header style={headerStyle}>
        <h1 style={{ margin: '0', cursor: 'pointer' }} onClick={() => setView('home')}>EcoPatchwork Sostenible</h1>
        <nav>
          <button style={navButtonStyle} onClick={() => setView('home')}>Inicio</button>
          <button style={navButtonStyle} onClick={() => setView('catalogo')}>Catálogo</button>
          <button style={navButtonStyle} onClick={() => setView('donacion')}>Dona tus Retazos</button>
        </nav>
      </header>
      <main style={{ minHeight: '80vh', padding: '20px' }}>
        {renderView()}
      </main>
      <footer style={footerStyle}>
        © 2025 Emprendimiento Sostenible | Prototipo Fase 1 Adriana Pardo
      </footer>
    </div>
  );
}

const headerStyle = {
    backgroundColor: '#005662', 
    color: 'white',
    padding: '15px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
};

const navButtonStyle = {
    margin: '0 10px',
    padding: '8px 15px',
    backgroundColor: 'transparent',
    color: 'white',
    border: '1px solid white',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
};

const footerStyle = {
    backgroundColor: '#f1f1f1',
    textAlign: 'center',
    padding: '15px',
    marginTop: 'auto',
    fontSize: '0.8em',
    borderTop: '1px solid #ddd'
}

export default App;
