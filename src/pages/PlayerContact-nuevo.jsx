import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPerfiles } from "../services/api";

export default function PlayerContact() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [jugador, setJugador] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const user = JSON.parse(localStorage.getItem("user") || "null");
    const puedeContactar =
        user?.role === "Entrenador" || user?.role === "Scout";

    useEffect(() => {
        let activo = true;

        const cargarJugador = async () => {
            setLoading(true);
            setJugador(null);
            setError("");

            try {
                if (!puedeContactar) {
                    throw new Error("No tenés permiso para contactar jugadores.");
                }

                const perfiles = await getPerfiles();

                const perfil = perfiles.find(
                    (p) => `db-${p.perfil_id}` === id
                );

                if (!perfil) {
                    throw new Error("Jugador no encontrado.");
                }

                if (Number(perfil.es_demo) !== 0) {
                    throw new Error("Los perfiles de demostración no admiten solicitudes de contacto.");
                }

                if (activo) {
                    setJugador({
                        nombre: perfil.nombre_completo,
                        posicion: perfil.posicion,
                        club: perfil.club,
                    });
                }
            } catch (error) {
                if (activo) setError(error.message);
            } finally {
                if (activo) setLoading(false);
            }
        };

        cargarJugador();

        return () => {
            activo = false;
        };
    }, [id, puedeContactar]);

    return (
        <main className="contact-page">
            <section className="contact-card">
                <button className="back-btn" onClick={() => navigate("/jugadores")}>
                    ← Volver a jugadores
                </button>

                <h1>Contacto con jugador</h1>

                {loading ? (
                    <p>Cargando datos del jugador...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : jugador ? (
                    <>
                        <p>Información deportiva de:</p>

                        <div className="contact-player-box">
                            <h2>{jugador.nombre}</h2>
                            <p>{jugador.posicion} · {jugador.club}</p>
                            <p>
                                Las solicitudes de contacto estarán disponibles próximamente.
                            </p>
                        </div>
                    </>
                ) : null}
            </section>
        </main>
    );
}
