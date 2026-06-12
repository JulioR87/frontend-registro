import './Principal.css';

export default function Principal() {
    return (
        <section className="pr-fade-in">
            <div className="pr-hero-section">
                <h1>CONOCE TU PRÓXIMO DESTINO</h1>
                <p>Descubre la segmentación definitiva de los vehículos que dominan el asfalto.</p>
            </div>

            <div className="pr-car-grid">
                <div className="pr-car-card">
                    <div className="pr-card-badge pr-badge-red">Pura Potencia</div>
                    <h3>Deportivos</h3>
                    <p>Diseñados para la velocidad, con aerodinámica salvaje, suspensiones rígidas y motores creados para romper cronómetros.</p>
                    <span className="pr-car-footer-text">Ver modelos ➜</span>
                </div>

                <div className="pr-car-card">
                    <div className="pr-card-badge pr-badge-grey">Espacio y Confort</div>
                    <h3>Familiares</h3>
                    <p>La combinación perfecta entre seguridad de vanguardia, maleteros de gran capacidad y la comodidad que tu rutina necesita.</p>
                    <span className="pr-car-footer-text">Explorar espacio ➜</span>
                </div>

                <div className="pr-car-card">
                    <div className="pr-card-badge pr-badge-dark">Kilómetros por delante</div>
                    <h3>De Viaje (Gran Turismo)</h3>
                    <p>Autonomía excelente, asistentes de conducción en carretera y habitáculos ergonómicos pensados para devorar largas distancias.</p>
                    <span className="pr-car-footer-text">Planes de ruta ➜</span>
                </div>
            </div>
        </section>
    );
}