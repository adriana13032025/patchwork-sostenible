import React from 'react';

const Home = () => {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>🧵 Eco-Relleno Textil y Patchwork Sostenible 🧵</h1>
      <p style={{ fontSize: '1.4em', margin: '25px 0', color: '#333' }}>
        Propuesta de Valor: Transformamos tus retazos inservibles en rellenos 100% sostenibles y accesorios decorativos únicos hechos con la técnica de Patchwork Artesanal.
      </p>
      <p style={{ fontSize: '1.1em', color: '#666' }}>
        Ayudamos a talleres a alcanzar el Cero Desperdicio y reducimos la contaminación textil en la comunidad.
      </p>
      <div style={{ margin: '30px 0' }}>
        <button style={buttonStyle}>Ver Catálogo Patchwork (Fase 2)</button>
        <button style={buttonStyle}>Solicitar Recolección de Retazos</button>
      </div>
    </div>
  );
};

const buttonStyle = {
  margin: '15px',
  padding: '12px 25px',
  fontSize: '1.1em',
  cursor: 'pointer',
  backgroundColor: '#4CAF50', 
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  boxShadow: '0 4px #388E3C'
};

export default Home;