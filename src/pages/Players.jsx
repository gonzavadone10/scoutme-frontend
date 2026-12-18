import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPerfiles } from "../services/api";


export default function Jugadores() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [jugadoresDB, setJugadoresDB] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [posicion, setPosicion] = useState("Todas");
  const puedeContactar =
    user?.role === "Entrenador" || user?.role === "Scout";

  useEffect(() => {
    const cargarPerfiles = async () => {
      try {
        const data = await getPerfiles();
        setJugadoresDB(data);
      } catch (error) {
        console.error("Error al cargar perfiles:", error);
      }
    };

    cargarPerfiles();
  }, []);

  const jugadoresDesdeBD = jugadoresDB.map((j) => ({
    id: `db-${j.perfil_id}`,
    perfilId: j.perfil_id,
    usuarioId: j.usuario_id,
    nombre: j.nombre_completo,
    posicion: j.posicion || "Sin posición",
    edad: j.edad || "-",
    club: j.club || "Sin club",
    pie: j.pie_habil || "Sin informar",
    estado: j.estado_fisico || "No informado",
    esDemo: Number(j.es_demo) === 1,
    goles: Number(j.goles),
    asistencias: Number(j.asistencias),
    minutos: Number(j.minutos),
    descripcion: j.biografia || "Jugador registrado en ScoutMe.",
    origen: "mysql",
  }));

  const jugadores = jugadoresDesdeBD;

  const posiciones = ["Todas", ...new Set(jugadores.map((j) => j.posicion))];

  const jugadoresFiltrados = jugadores.filter((jugador) => {
    const coincideBusqueda =
      jugador.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      jugador.club.toLowerCase().includes(busqueda.toLowerCase()) ||
      jugador.posicion.toLowerCase().includes(busqueda.toLowerCase());

    const coincidePosicion =
      posicion === "Todas" || jugador.posicion === posicion;


    return coincideBusqueda && coincidePosicion;
  });

  return (
    <main className="players-page">
      <section className="players-hero">
        <p className="players-kicker">Scouting digital</p>
        <h1>Jugadores</h1>
        <p>
          Explorá perfiles deportivos con estadísticas y estado físico. Usá filtros para encontrar jugadores según las
          necesidades del club o entrenador.
        </p>
      </section>

      <section className="players-filters">
        <input
          type="text"
          placeholder="Buscar por nombre, club o posición..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <select value={posicion} onChange={(e) => setPosicion(e.target.value)}>
          {posiciones.map((pos) => (
            <option key={pos} value={pos}>
              {pos}
            </option>
          ))}
        </select>

        
      </section>

      <section className="players-count">
        <span>{jugadoresFiltrados.length}</span> jugadores encontrados
      </section>

      <section className="players-grid">
        {jugadoresFiltrados.map((jugador) => (
          <article
            className="player-card scout-card"
            key={jugador.id}
          >
            <div className="player-card-top">
              <div className="player-icon">⚽</div>

              <div>
                <h2 className="player-name">{jugador.nombre}</h2>
                <p className="player-pos">{jugador.posicion}</p>
              </div>

              <span className="player-badge pending">
                {jugador.esDemo ? "Demostración" : "Registrado"}
              </span>
            </div>

            <p className="player-description">{jugador.descripcion}</p>

            <div className="player-info-grid">
              <div>
                <span>Edad</span>
                <strong>{jugador.edad}</strong>
              </div>

              <div>
                <span>Club</span>
                <strong>{jugador.club}</strong>
              </div>

              <div>
                <span>Pie hábil</span>
                <strong>{jugador.pie}</strong>
              </div>

              <div>
                <span>Estado</span>
                <strong>{jugador.estado}</strong>
              </div>
            </div>

            <div className="player-stats-row">
              <div>
                <strong>{jugador.goles}</strong>
                <span>Goles</span>
              </div>

              <div>
                <strong>{jugador.asistencias}</strong>
                <span>Asist.</span>
              </div>

              <div>
                <strong>{jugador.minutos}</strong>
                <span>Min.</span>
              </div>
            </div>

            <div className="player-actions">
              <button
                onClick={() => navigate(`/jugadores/${jugador.id}`)}
              >
                Ver perfil
              </button>

              <button
                className="secondary-action"
                disabled={jugador.esDemo || !puedeContactar}
                onClick={() => navigate(`/contacto/${jugador.id}`)}
              >
                Contactar
              </button>

              <div className="players-actions">
                <button
                  className="compare-btn"
                  onClick={() => navigate("/compare")}
                >
                  ⚔️ Comparar jugadores
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {jugadoresFiltrados.length === 0 && (
        <p className="empty-players">
          No se encontraron jugadores con esos filtros.
        </p>
      )}
    </main>
  );
}