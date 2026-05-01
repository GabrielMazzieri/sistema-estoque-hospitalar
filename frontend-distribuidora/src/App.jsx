import React, { useState } from 'react';
import Login from './components/Login';       
import Principal from './components/Principal';

export default function App() {
  const [usuario, setUsuario] = useState(null);

  if (!usuario) {
    return <Login onLogin={setUsuario} />;
  }

  return <Principal usuario={usuario} onLogout={() => setUsuario(null)} />;
}