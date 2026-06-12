import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Registro.css';

export default function Registro({ setMensaje, setEsError }) {
    const [registroForm, setRegistroForm] = useState({
        nombre: "", apellido: "", fechaNacimiento: "", documentoIdentidad: "",
        direccion: "", email: "", usuario: "", password: ""
    });
    const navigate = useNavigate();

    const handleChange = (e) => setRegistroForm({ ...registroForm, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMensaje(""); setEsError(false);
        try {
            const response = await fetch("http://localhost:8081/api/usuarios/registro", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(registroForm),
            });
            const text = await response.text();
            if (response.ok) {
                setMensaje(text);
                navigate("/login");
            } else {
                setEsError(true);
                setMensaje(text);
            }
        } catch (error) {
            setEsError(true);
            setMensaje("Error de conexión con el backend.");
        }
    };

    return (
        <section className="rg-form-box rg-fade-in">
            <h2>Formulario de Registro</h2>
            <form onSubmit={handleSubmit} className="rg-grid-form">
                <input type="text" name="nombre" placeholder="Nombre" value={registroForm.nombre} onChange={handleChange} required />
                <input type="text" name="apellido" placeholder="Apellido" value={registroForm.apellido} onChange={handleChange} required />
                <input type="date" name="fechaNacimiento" value={registroForm.fechaNacimiento} onChange={handleChange} required />
                <input type="text" name="documentoIdentidad" placeholder="DNI o NIE" value={registroForm.documentoIdentidad} onChange={handleChange} required />
                <input type="text" name="direccion" placeholder="Dirección" className="rg-full-width" value={registroForm.direccion} onChange={handleChange} />
                <input type="email" name="email" placeholder="Correo electrónico" className="rg-full-width" value={registroForm.email} onChange={handleChange} required />
                <input type="text" name="usuario" placeholder="Crea tu usuario" value={registroForm.usuario} onChange={handleChange} required />
                <input type="password" name="password" placeholder="Contraseña de acceso" value={registroForm.password} onChange={handleChange} required />
                <button type="submit" className="rg-btn-submit rg-full-width">Finalizar Registro</button>
            </form>
        </section>
    );
}