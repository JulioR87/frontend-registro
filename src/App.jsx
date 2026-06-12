import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import './App.css';

// Componentes modulares
import ScrollToTop from './componentes/ScrollToTop.jsx';
import Header from './componentes/Header.jsx';
import Footer from './componentes/Footer.jsx';
import Principal from './componentes/Principal.jsx';
import Login from './componentes/Login.jsx';
import Registro from './componentes/Registro.jsx';
import Nosotros from './componentes/Nosotros.jsx';
import Equipo from './componentes/Equipo.jsx';

function App() {
  const [usuarioLogueado, setUsuarioLogueado] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [esError, setEsError] = useState(false);

  const handleLogout = () => {
    setUsuarioLogueado(null);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="app-container">

        <Header usuarioLogueado={usuarioLogueado} onLogout={handleLogout} />

        {mensaje && (
          <div className={`global-alert ${esError ? "alert-danger" : "alert-success"}`}>
            {mensaje}
          </div>
        )}

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Principal />} />
            <Route path="/login" element={<Login setUsuarioLogueado={setUsuarioLogueado} setMensaje={setMensaje} setEsError={setEsError} />} />
            <Route path="/registro" element={<Registro setMensaje={setMensaje} setEsError={setEsError} />} />

            {/* 2. Así quedan tus dos líneas limpias de estilos intrusivos */}
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/equipo" element={<Equipo />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;