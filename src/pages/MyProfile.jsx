import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { eliminarPerfil, getEstadisticas, getPerfil } from "../services/api";
import "./MyProfile.css";

export default function MyProfile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const [perfil, setPerfil] = useState(null);
  const [estadisticas, setEstadisticas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargarPerfil = async () => {
      if (!user?.id) {
        setLoading(false);
        return;
      }

      try {
        const data = await getPerfil(user.id);
        setPerfil(data);

        const statsData = await getEstadisticas(data.id);
        setEstadisticas(statsData);
      } catch (error) {
        setPerfil(null);
      } finally {
        setLoading(false);
      }
    };

    cargarPerfil();
  }, [user?.id]);

  const handleEliminarPerfil = async () => {
    try {
      await eliminarPerfil(user.id);
      setPerfil(null);
      navigate("/mi-perfil");
    } catch (error) {
      alert("No se pudo eliminar el perfil");
    }
  };

  const ultimosPartidos = estadisticas.slice(0, 3);

  if (!user) {
    return (
      <main className="profile-container">
        <section className="profile-empty-card">
          <h1>Mi Perfil Deportivo</h1>
          <p>Primero tenés que iniciar sesión para crear tu perfil.</p>

          <Link to="/login" className="profile-button">
            Iniciar sesión
          </Link>
        </section>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="profile-container">
        <section className="profile-empty-card">
          <h1>Mi Perfil Deportivo</h1>
          <p>Cargando perfil...</p>
        </section>
      </main>
    );
  }

  if (!perfil) {
    return (
      <main className="profile-container">
        <section className="profile-empty-card">
          <h1>Mi Perfil Deportivo</h1>
          <p>Todavía no creaste tu perfil deportivo.</p>

          <Link to="/crear-perfil" className="profile-button">
            Crear perfil
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="profile-container">
      <h1>Mi Perfil Deportivo</h1>

      <section className="profile-card">
        <div className="profile-avatar">
          {user.nombreCompleto?.charAt(0).toUpperCase()}
        </div>

        <h2>{user.nombreCompleto}</h2>

        <p>
          <strong>Edad:</strong> {perfil.edad} años
        </p>

        <p>
          <strong>Posición:</strong> {perfil.posicion}
        </p>

        <p>
          <strong>Club:</strong> {perfil.club}
        </p>

        <p>
          <strong>Pie hábil:</strong> {perfil.pie_habil}
        </p>

        <p>
          <strong>Estado físico:</strong> {perfil.estado_fisico || "No informado"}
        </p>

        <p>
          <strong>Biografía:</strong> {perfil.biografia}
        </p>

        <div className="profile-actions">
          <Link to="/crear-perfil" className="profile-button">
            Editar perfil
          </Link>

          <Link to="/estadisticas" className="profile-button">
            Mis estadísticas
          </Link>

          <button
            className="profile-delete-button"
            onClick={handleEliminarPerfil}
          >
            Eliminar perfil
          </button>
        </div>
        <div className="profile-stats-section">
          <h3>Últimos partidos cargados</h3>

          {ultimosPartidos.length === 0 ? (
            <p>Todavía no cargaste estadísticas.</p>
          ) : (
            <div className="profile-stats-list">
              {ultimosPartidos.map((stat) => (
                <div className="profile-stat-card" key={stat.id}>
                  <h4>⚽ vs {stat.rival || "Rival no informado"}</h4>

                  <div className="profile-stat-grid">
                    <p>
                      <strong>Goles</strong>
                      <span>{stat.goles}</span>
                    </p>

                    <p>
                      <strong>Asistencias</strong>
                      <span>{stat.asistencias}</span>
                    </p>

                    <p>
                      <strong>Minutos</strong>
                      <span>{stat.minutos}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}