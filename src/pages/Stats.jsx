import { useEffect, useState } from "react";
import {
  crearEstadistica,
  getEstadisticas,
  getPerfil,
  eliminarEstadistica,
} from "../services/api";
import "./Stats.css";

export default function Stats() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [perfil, setPerfil] = useState(null);
  const [estadisticas, setEstadisticas] = useState([]);

  const [rival, setRival] = useState("");
  const [goles, setGoles] = useState("");
  const [asistencias, setAsistencias] = useState("");
  const [minutos, setMinutos] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      if (!user?.id) {
        setMensaje("Primero debés iniciar sesión.");
        return;
      }

      const perfilData = await getPerfil(user.id);
      setPerfil(perfilData);

      const statsData = await getEstadisticas(perfilData.id);
      setEstadisticas(statsData);
    } catch (error) {
      setMensaje("Primero debés crear un perfil deportivo.");
    }
  };

  const guardar = async () => {
    try {
      if (!perfil?.id) {
        setMensaje("Primero debés crear un perfil deportivo.");
        return;
      }

      await crearEstadistica({
        perfilId: perfil.id,
        rival,
        partidos: 1,
        goles,
        asistencias,
        minutos,
      });

      setMensaje("Estadística guardada correctamente.");

      setRival("");
      setGoles("");
      setAsistencias("");
      setMinutos("");

      const statsData = await getEstadisticas(perfil.id);
      setEstadisticas(statsData);
    } catch (error) {
      setMensaje(error.message || "No se pudo guardar la estadística.");
    }
  };

  const eliminar = async (id) => {
    try {
      await eliminarEstadistica(id);

      const statsData = await getEstadisticas(perfil.id);
      setEstadisticas(statsData);

      setMensaje("Partido eliminado correctamente.");
    } catch (error) {
      setMensaje("No se pudo eliminar el partido.");
    }
  };

  return (
    <main className="stats-container">
      <section className="stats-card">
        <h1>Mis estadísticas</h1>

        <p className="stats-subtitle">
          Cargá el rendimiento de tus partidos. Estas estadísticas se asociarán a tu perfil deportivo y podrán ser visualizadas por entrenadores y scouts.
        </p>

        {perfil && (
          <div className="stats-profile-card">
            <h2>{user?.nombreCompleto}</h2>

            <p>
              <strong>Posición:</strong> {perfil.posicion}
            </p>

            <p>
              <strong>Club:</strong> {perfil.club}
            </p>
          </div>
        )}

        <input
          type="text"
          placeholder="Rival"
          value={rival}
          onChange={(e) => setRival(e.target.value)}
        />

        <input
          type="number"
          placeholder="Goles"
          value={goles}
          onChange={(e) => setGoles(e.target.value)}
        />

        <input
          type="number"
          placeholder="Asistencias"
          value={asistencias}
          onChange={(e) => setAsistencias(e.target.value)}
        />

        <input
          type="number"
          placeholder="Minutos jugados"
          value={minutos}
          onChange={(e) => setMinutos(e.target.value)}
        />

        <button onClick={guardar}>Guardar estadística</button>

        {mensaje && <p className="stats-message">{mensaje}</p>}

        {estadisticas.length > 0 && (
          <div className="stats-history">
            <h2>Historial de estadísticas</h2>

            {estadisticas.map((stat) => (
              <div className="stats-item" key={stat.id}>

                <div className="stats-header">
                  <h3>⚽ vs {stat.rival || "Rival no informado"}</h3>

                  <button
                    className="delete-stat-btn"
                    onClick={() => eliminar(stat.id)}
                  >
                    Eliminar
                  </button>
                </div>

                <div className="stats-grid">

                  <div>
                    <strong>⚽ Goles</strong>
                    <p>{stat.goles}</p>
                  </div>

                  <div>
                    <strong>🅰 Asistencias</strong>
                    <p>{stat.asistencias}</p>
                  </div>

                  <div>
                    <strong>⏱ Minutos</strong>
                    <p>{stat.minutos}</p>
                  </div>

                </div>

              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}