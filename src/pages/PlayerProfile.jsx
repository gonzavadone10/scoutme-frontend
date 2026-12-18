import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { getPerfiles } from "../services/api";




export default function PlayerProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [jugadorBD, setJugadorBD] = useState(null);
  const [loading, setLoading] = useState(id?.startsWith("db-"));

  useEffect(() => {
    const cargarJugadorBD = async () => {
      if (!id?.startsWith("db-")) return;

      try {
        const perfilId = Number(id.replace("db-", ""));

        const perfiles = await getPerfiles();
        const perfil = perfiles.find((p) => p.perfil_id === perfilId);

        if (!perfil) {
          setJugadorBD(null);
          return;
        }



        setJugadorBD({
          id: `db-${perfil.perfil_id}`,
          nombre: perfil.nombre_completo,
          posicion: perfil.posicion,
          edad: perfil.edad,
          club: perfil.club,
          pie: perfil.pie_habil,
          estado: perfil.estado_fisico || "No informado",
          esDemo: Number(perfil.es_demo) === 1,
          goles: Number(perfil.goles || 0),
          asistencias: Number(perfil.asistencias || 0),
          minutos: Number(perfil.minutos || 0),
          descripcion: perfil.biografia || "Jugador registrado en ScoutMe.",
          logros: [],
          videos: [],
        });
      } catch (error) {
        console.error("Error al cargar jugador desde MySQL:", error);
      } finally {
        setLoading(false);
      }
    };

    cargarJugadorBD();
  }, [id]);

  const jugador = jugadorBD;

  if (loading) {
    return (
      <main className="profile-page">
        <p>Cargando perfil...</p>
      </main>
    );
  }

  if (!jugador) {
    return (
      <main className="profile-page">
        <button className="back-btn" onClick={() => navigate("/jugadores")}>
          ← Volver a jugadores
        </button>
        <h1>Perfil no encontrado</h1>
      </main>
    );
  }

  const statsChartData = [
    { nombre: "Goles", valor: jugador.goles },
    { nombre: "Asistencias", valor: jugador.asistencias },
  ];

  return (
    <main className="profile-page">
      <button className="back-btn" onClick={() => navigate("/jugadores")}>
        ← Volver a jugadores
      </button>

      <section className="profile-hero-card">
        <div className="profile-avatar">⚽</div>

        <div>
          <span className="profile-badge pending">
            {jugador.esDemo ? "Perfil de demostración" : "Perfil registrado"}
          </span>

          <h1>{jugador.nombre}</h1>
          <p>{jugador.posicion} · {jugador.edad} años · {jugador.club}</p>
        </div>
      </section>

      <section className="profile-grid">
        <article className="profile-card">
          <h2>Resumen deportivo</h2>
          <p>{jugador.descripcion}</p>

          <div className="profile-info-list">
            <div><span>Pie hábil</span><strong>{jugador.pie}</strong></div>
            <div><span>Estado físico</span><strong>{jugador.estado}</strong></div>
            <div><span>Club actual</span><strong>{jugador.club}</strong></div>
          </div>
        </article>

        <article className="profile-card">
          <h2>Estadísticas principales</h2>

          <div className="profile-stats">
            <div><strong>{jugador.goles}</strong><span>Goles</span></div>
            <div><strong>{jugador.asistencias}</strong><span>Asistencias</span></div>
            <div><strong>{jugador.minutos}</strong><span>Minutos</span></div>
          </div>

          <div className="profile-chart">
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={statsChartData}>
                <CartesianGrid stroke="rgba(0,0,0,0.08)" strokeDasharray="3 3" />
                <XAxis dataKey="nombre" tick={{ fill: "#374151", fontSize: 13 }} />
                <YAxis tick={{ fill: "#374151", fontSize: 13 }} />
                <Tooltip />
                <Bar dataKey="valor" fill="#1694ff" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      <section className="profile-grid">
        <article className="profile-card">
          <h2>Videos destacados</h2>

          <div className="video-list">
            {jugador.videos.length === 0 && <p>No hay videos disponibles.</p>}
            {jugador.videos.map((video) => (
              <div className="video-item" key={video}>
                🎥 {video}
              </div>
            ))}
          </div>
        </article>

        <article className="profile-card">
          <h2>Logros y validaciones</h2>

          <div className="achievement-list">
            {jugador.logros.length === 0 && <p>No hay logros ni validaciones disponibles.</p>}
            {jugador.logros.map((logro) => (
              <div className="achievement-item" key={logro}>
                ✔ {logro}
              </div>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}