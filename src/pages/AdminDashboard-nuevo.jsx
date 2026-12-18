
import { useEffect, useState } from "react";
import "./AdminDashboard.css";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

export default function AdminDashboard() {
  const [resumen, setResumen] = useState(null);
  const [usuarios, setUsuarios] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Debés iniciar sesión para acceder al panel");
      }

      const opciones = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const resumenRes = await fetch(`${API_URL}/admin/resumen`, opciones);
      const usuariosRes = await fetch(`${API_URL}/admin/usuarios`, opciones);

      if (!resumenRes.ok || !usuariosRes.ok) {
        throw new Error("No se pudieron cargar los datos del panel");
      }

      const resumenData = await resumenRes.json();
      const usuariosData = await usuariosRes.json();

      setResumen(resumenData);
      setUsuarios(usuariosData);
    } catch (error) {
      setError(error.message);
    }
  };

  if (error) {
    return (
      <main className="admin-container">
        <section className="admin-panel">
          <h1>Panel de Administración</h1>
          <p className="admin-error">{error}</p>
        </section>
      </main>
    );
  }

  if (!resumen) {
    return (
      <main className="admin-container">
        <section className="admin-panel">
          <h1>Panel de Administración</h1>
          <p>Cargando datos...</p>
        </section>
      </main>
    );
  }

  return (
    <main className="admin-container">
      <section className="admin-panel">
        <div className="admin-header">
          <div>
            <p className="admin-kicker">ScoutMe Admin</p>
            <h1>Panel de Administración</h1>
            <p>
              Gestión general de usuarios, perfiles deportivos y roles de la plataforma.
            </p>
          </div>
        </div>

        <div className="admin-cards">
          <div className="admin-card">
            <span>👥</span>
            <p>Usuarios registrados</p>
            <strong>{resumen.usuarios}</strong>
          </div>

          <div className="admin-card">
            <span>⚽</span>
            <p>Perfiles creados</p>
            <strong>{resumen.perfiles}</strong>
          </div>

          <div className="admin-card">
            <span>🛡️</span>
            <p>Administradores</p>
            <strong>{resumen.admins || 0}</strong>
          </div>

          <div className="admin-card">
            <span>🎯</span>
            <p>Jugadores</p>
            <strong>{resumen.jugadores || 0}</strong>
          </div>
        </div>

        <div className="admin-section">
          <h2>Distribución por roles</h2>

          <div className="roles-grid">
            <div className="role-pill">
              <span>🛡️ Admin</span>
              <strong>{resumen.admins || 0}</strong>
            </div>

            <div className="role-pill">
              <span>🎯 Jugador</span>
              <strong>{resumen.jugadores || 0}</strong>
            </div>

            <div className="role-pill">
              <span>📋 Entrenador</span>
              <strong>{resumen.entrenadores || 0}</strong>
            </div>

            <div className="role-pill">
              <span>🔎 Scout</span>
              <strong>{resumen.scouts || 0}</strong>
            </div>
          </div>
        </div>

        <div className="admin-section">
          <h2>Usuarios registrados</h2>

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Rol</th>
                </tr>
              </thead>

              <tbody>
                {usuarios.map((usuario) => (
                  <tr key={usuario.id}>
                    <td>{usuario.id}</td>
                    <td>{usuario.nombre_completo}</td>
                    <td>{usuario.email}</td>
                    <td>
                      <span className={`role-badge role-${usuario.rol.toLowerCase()}`}>
                        {usuario.rol}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
