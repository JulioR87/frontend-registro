import { Link } from 'react-router-dom';
import './Header.css';

export default function Header({ usuarioLogueado, onLogout }) {
    return (
        <header className="hd-site-header">
            <div className="hd-logo">🔴 DRIVE<span>X</span></div>
            <nav className="hd-site-nav">
                <Link to="/">Inicio</Link>
                <Link to="/nosotros">Nosotros</Link>
                <Link to="/equipo">Equipo</Link>
            </nav>
            <div className="hd-auth-buttons">
                {usuarioLogueado ? (
                    <div className="hd-user-profile">
                        Bienvenido, <span className="hd-user-name">{usuarioLogueado.nombre}</span>
                        <button onClick={onLogout} className="hd-btn-logout">Salir</button>
                    </div>
                ) : (
                    <>
                        <Link to="/login" className="hd-btn-link hd-btn-secondary">Ingresa</Link>
                        <Link to="/registro" className="hd-btn-link hd-btn-primary">Regístrate</Link>
                    </>
                )}
            </div>
        </header>
    );
}