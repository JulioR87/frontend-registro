import './Footer.css';

export default function Footer() {
    return (
        <footer className="ft-site-footer">
            <div className="ft-footer-content">
                <div className="ft-footer-section">
                    <h4>🔴 DRIVE<span>X</span></h4>
                    <p>Líderes en documentación y análisis del motor contemporáneo.</p>
                </div>
                <div className="ft-footer-section">
                    <h4>Enlaces Legales</h4>
                    <ul>
                        <li><a href="#">Política de Privacidad</a></li>
                        <li><a href="#">Términos de Servicio</a></li>
                        <li><a href="#">Soporte Técnico</a></li>
                    </ul>
                </div>
                <div className="ft-footer-section">
                    <h4>Contacto</h4>
                    <p>📍 Carrer del Marroc, Barcelona</p>
                    <p>📧 info@drivex.com</p>
                </div>
            </div>
            <div className="ft-footer-bottom">
                &copy; 2026 DRIVEX S.A. Todos los derechos reservados. Desarrollado con Spring Boot y React.
            </div>
        </footer>
    );
}