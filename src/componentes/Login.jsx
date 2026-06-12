import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

export default function Login({ setUsuarioLogueado, setMensaje, setEsError }) {
    const [loginForm, setLoginForm] = useState({ usuario: "", password: "" });
    const navigate = useNavigate();

    const handleChange = (e) => setLoginForm({ ...loginForm, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMensaje(""); setEsError(false);
        try {
            const response = await fetch("http://localhost:8081/api/usuarios/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(loginForm),
            });

            if (response.ok) {
                const data = await response.json();
                setUsuarioLogueado(data);
                navigate("/");
            } else {
                setEsError(true);
                setMensaje("Credenciales incorrectas o usuario no encontrado.");
            }
        } catch (error) {
            setEsError(true);
            setMensaje("Error al conectar con el servidor.");
        }
    };

    return (
        <section className="lg-form-box lg-fade-in">
            <h2>Iniciar Sesión</h2>
            <form onSubmit={handleSubmit}>
                <div className="lg-input-group">
                    <label>Usuario</label>
                    <input type="text" name="usuario" value={loginForm.usuario} onChange={handleChange} required />
                </div>
                <div className="lg-input-group">
                    <label>Contraseña</label>
                    <input type="password" name="password" value={loginForm.password} onChange={handleChange} required />
                </div>
                <button type="submit" className="lg-btn-submit">Entrar</button>
            </form>
        </section>
    );
}