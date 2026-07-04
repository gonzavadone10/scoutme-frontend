import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPerfiles } from "../services/api";

export default function PlayerContact() {
    const jugadores = [
        {
            id: 1,
            nombre: "Matías Romero",
            posicion: "Extremo derecho",
            club: "Club Atlético Norte",
            validado: true,
            goles: 12,
            asistencias: 7,
            partidos: 18,
            minutos: 840,
        },
        {
            id: 2,
            nombre: "Franco Pérez",
            posicion: "Volante central",
            club: "Deportivo Sur",
            validado: true,
            goles: 4,
            asistencias: 11,
            partidos: 20,
            minutos: 1020,
        },
        {
            id: 3,
            nombre: "Lucas Torres",
            posicion: "Defensor central",
            club: "Atlético Oeste",
            validado: false,
            goles: 2,
            asistencias: 1,
            partidos: 21,
            minutos: 1150,
        },
        {
            id: 4,
            nombre: "Tomás Aguirre",
            posicion: "Delantero centro",
            club: "Barrio Norte FC",
            validado: true,
            goles: 18,
            asistencias: 3,
            partidos: 19,
            minutos: 970,
        },
        {
            id: 5,
            nombre: "Nicolás Silva",
            posicion: "Lateral izquierdo",
            club: "Juventud Sur",
            validado: false,
            goles: 1,
            asistencias: 6,
            partidos: 16,
            minutos: 760,
        },
        {
            id: 6,
            nombre: "Bruno Medina",
            posicion: "Arquero",
            club: "San Martín FC",
            validado: true,
            goles: 0,
            asistencias: 0,
            partidos: 22,
            minutos: 1200,
        },
        {
            id: 7,
            nombre: "Santiago López",
            posicion: "Enganche",
            club: "Estrella del Sur",
            validado: true,
            goles: 9,
            asistencias: 10,
            partidos: 18,
            minutos: 930,
        },
        {
            id: 8,
            nombre: "Agustín Herrera",
            posicion: "Lateral derecho",
            club: "Defensores Unidos",
            validado: false,
            goles: 1,
            asistencias: 5,
            partidos: 17,
            minutos: 880,
        },
        {
            id: 9,
            nombre: "Joaquín Morales",
            posicion: "Delantero centro",
            club: "Atlético Barrio Sur",
            validado: true,
            goles: 15,
            asistencias: 4,
            partidos: 20,
            minutos: 1010,
        },
    ];
    const { id } = useParams();
    const navigate = useNavigate();

    const [jugador, setJugador] = useState(null);
    const [asunto, setAsunto] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [enviado, setEnviado] = useState(false);

    useEffect(() => {
        const cargarJugador = async () => {

            // Jugador registrado en MySQL
            if (String(id).startsWith("db-")) {
                try {
                    const perfiles = await getPerfiles();

                    const perfilId = String(id).replace("db-", "");

                    const perfil = perfiles.find(
                        (p) => String(p.perfil_id) === perfilId
                    );

                    if (perfil) {
                        setJugador({
                            nombre: perfil.nombre_completo,
                            posicion: perfil.posicion,
                            club: perfil.club,
                            email: perfil.email,
                        });
                    }

                } catch (error) {
                    console.error(error);
                }

                return;
            }

            // Jugador mock
            const jugadorMock = jugadores.find(
                (j) => j.id === Number(id)
            );

            if (jugadorMock) {
                const emailFicticio = jugadorMock.nombre
                    .toLowerCase()
                    .normalize("NFD")
                    .replace(/[\u0300-\u036f]/g, "")
                    .replaceAll(" ", ".") + "@scoutme.com";

                setJugador({
                    nombre: jugadorMock.nombre,
                    posicion: jugadorMock.posicion,
                    club: jugadorMock.club,
                    email: emailFicticio,
                });
            }
        };

        cargarJugador();
    }, [id]);

    const enviarSolicitud = (e) => {
        e.preventDefault();

        if (!asunto || !mensaje) {
            alert("Completá el asunto y el mensaje.");
            return;
        }

        setEnviado(true);
        setAsunto("");
        setMensaje("");
    };

    if (!jugador) {
        return (
            <main className="contact-page">
                <section className="contact-card">
                    <h1>Contacto con jugador</h1>
                    <p>Cargando datos del jugador...</p>

                    <button className="btn-primary" onClick={() => navigate("/jugadores")}>
                        Volver a jugadores
                    </button>
                </section>
            </main>
        );
    }

    return (
        <main className="contact-page">
            <section className="contact-card">
                <button className="back-btn" onClick={() => navigate("/jugadores")}>
                    ← Volver a jugadores
                </button>

                <h1>Contacto con jugador</h1>

                <p>
                    Estás enviando una solicitud de contacto para:
                </p>

                <div className="contact-player-box">
                    <h2>{jugador.nombre}</h2>
                    <p>{jugador.posicion} · {jugador.club}</p>
                    <p>
                        <strong>Email:</strong> {jugador.email}
                    </p>
                </div>

                {enviado ? (
                    <p className="stats-message">
                        Solicitud enviada correctamente.
                    </p>
                ) : (
                    <form onSubmit={enviarSolicitud}>
                        <input
                            className="form-input"
                            type="text"
                            placeholder="Asunto"
                            value={asunto}
                            onChange={(e) => setAsunto(e.target.value)}
                        />

                        <textarea
                            className="form-input"
                            placeholder="Mensaje"
                            value={mensaje}
                            onChange={(e) => setMensaje(e.target.value)}
                        />

                        <button className="btn-primary" type="submit">
                            Enviar solicitud
                        </button>
                    </form>
                )}
            </section>
        </main>
    );
}