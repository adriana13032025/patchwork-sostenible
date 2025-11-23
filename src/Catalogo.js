import React from 'react';

const Catalogo = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h2>✨ Catálogo de Accesorios Únicos (Prototipo Fase 1)</h2>
      <p style={{ color: '#888' }}>*En la Fase 2 agregare fotos reales de los productos terminados.*</p>
      
      <div style={productContainerStyle}>
        {/* Producto 1: Cojín */}
        <div style={productItemStyle}>
          <div style={imagePlaceholderStyle}>[Imagen del Cojín Patchwork]</div>
          <h4>Cojín Decorativo Eco-Relleno</h4>
          <p>Relleno 100% upcycled de fibra textil desensamblada. Duradero e hipoalergénico.</p>
          <p style={{ fontWeight: 'bold' }}>Precio Estimado: $199 MXN</p>
        </div>

        {/* Producto 2: Estuche */}
        <div style={productItemStyle}>
          <div style={imagePlaceholderStyle}>[Imagen del Estuche/Bolsa de Patchwork]</div>
          <h4>Estuche/Bolsa de Mano Sostenible</h4>
          <p>Hecha con retazos de diseños variados. Ideal para almacenar material de costura.</p>
          <p style={{ fontWeight: 'bold' }}>Precio Estimado: $249 MXN</p>
        </div>
      </div>
    </div>
  );
};

const productContainerStyle = {
  display: 'flex',
  justifyContent: 'space-around',
  flexWrap: 'wrap',
  marginTop: '20px'
};

const productItemStyle = {
  border: '1px solid #ddd',
  borderRadius: '8px',
  padding: '20px',
  margin: '15px',
  width: '300px',
  textAlign: 'center',
  boxShadow: '0 4px 8px rgba(0,0,0,0.05)'
};

const imagePlaceholderStyle = {
    height: '150px',
    backgroundColor: '#eee',
    lineHeight: '150px',
    marginBottom: '10px',
    color: '#aaa'
}

export default Catalogo;