import React from 'react';

const Donacion = () => {
  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>♻️ Solicita la Recolección de tus Retazos</h2>
      <p>El servicio de recolección es el Prototipo clave de esta fase 1.</p>
      
      <form style={{ display: 'grid', gap: '20px', border: '1px solid #005662', padding: '20px', borderRadius: '10px' }}>
        <h4 style={{ margin: '0' }}>Formulario de Servicio (Evidencia de Prototipo)</h4>
        
        <label>Nombre o Razón Social (Taller/Vecino):</label>
        <input type="text" placeholder="Ej. Taller 'La Aguja de Oro'" style={inputStyle} />
        
        <label>Cantidad Estimada de Retazos a Donar (kg):</label>
        <input type="number" placeholder="Ej. 5 kg (solo retazos pequeños y limpios)" style={inputStyle} />
        
        <label>Dirección de Recolección:</label>
        <textarea placeholder="Calle, número, colonia, referencias" style={{ ...inputStyle, height: '80px' }}></textarea>
        
        <p style={{ fontSize: '0.9em', color: '#666' }}>*Nos pondremos en contacto en 24h para confirmar la cita y horario.</p>
        
        <button type="submit" style={submitButtonStyle}>
          Agendar Recolección (Prototipo)
        </button>
      </form>
    </div>
  );
};

const inputStyle = {
  padding: '10px',
  border: '1px solid #ccc',
  borderRadius: '4px'
};

const submitButtonStyle = {
    padding: '12px 25px',
    fontSize: '1.1em',
    cursor: 'pointer',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    backgroundColor: '#333'
  };

export default Donacion;