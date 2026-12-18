import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    Legend,
} from "recharts";
import { getTodosLosPerfiles } from "../services/api";



export default function ComparePlayers() {
    const [player1Id, setPlayer1Id] = useState("");
    const [player2Id, setPlayer2Id] = useState("");
    const [jugadoresBD, setJugadoresBD] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        cargarJugadores();
    }, []);

    const cargarJugadores = async () => {
        try {
            const perfiles = await getTodosLosPerfiles();

            const jugadoresDesdeBD = perfiles.map((j) => ({
                id: `db-${j.perfil_id}`,
                nombre: j.nombre_completo,
                posicion: j.posicion,
                club: j.club,
                esDemo: Number(j.es_demo) === 1,
                goles: Number(j.goles),
                asistencias: Number(j.asistencias),
                minutos: Number(j.minutos),
            }));

            setJugadoresBD(jugadoresDesdeBD);
            setPlayer1Id(jugadoresDesdeBD[0]?.id || "");
            setPlayer2Id(jugadoresDesdeBD[1]?.id || jugadoresDesdeBD[0]?.id || "");

        } catch (error) {
            console.error(error);
        }
    };
    const todosLosJugadores = jugadoresBD;
    const player1 = todosLosJugadores.find(
        (j) => String(j.id) === String(player1Id)
    );

    const player2 = todosLosJugadores.find(
        (j) => String(j.id) === String(player2Id)
    );

    if (!player1 || !player2) {
        return (
            <main className="compare-page">
                <button className="back-btn" onClick={() => navigate("/jugadores")}>
                    Volver a jugadores
                </button>
                <p>Esperando jugadores disponibles...</p>
            </main>
        );
    }

    const comparisonData = [
        {
            estadistica: "Goles",
            jugador1: player1.goles,
            jugador2: player2.goles,
        },
        {
            estadistica: "Asistencias",
            jugador1: player1.asistencias,
            jugador2: player2.asistencias,
        },
    ];

    return (
        <main className="compare-page">
            <button className="back-btn" onClick={() => navigate("/jugadores")}>
                ← Volver a jugadores
            </button>
            <h1 className="compare-title">
                Comparación de Jugadores
            </h1>

            <div className="compare-selects">
                <select
                    value={player1Id}
                    onChange={(e) => setPlayer1Id(e.target.value)}
                >
                    {todosLosJugadores.map((j) => (
                        <option key={j.id} value={j.id}>
                            {j.nombre}{j.esDemo ? " (Demo)" : ""}
                        </option>
                    ))}
                </select>

                <select
                    value={player2Id}
                    onChange={(e) => setPlayer2Id(e.target.value)}
                >
                    {todosLosJugadores.map((j) => (
                        <option key={j.id} value={j.id}>
                            {j.nombre}{j.esDemo ? " (Demo)" : ""}
                        </option>
                    ))}
                </select>
            </div>

            <div className="compare-profile-cards">
                <div className="compare-profile-card">
                    <span className="profile-badge pending">
                        {player1.esDemo ? "Demostración" : "Registrado"}
                    </span>

                    <h2>{player1.nombre}</h2>
                    <p>{player1.posicion}</p>

                    <div className="compare-profile-info">
                        <span>{player1.club}</span>
                    </div>
                </div>

                <div className="compare-profile-card">
                    <span className="profile-badge pending">
                        {player2.esDemo ? "Demostración" : "Registrado"}
                    </span>

                    <h2>{player2.nombre}</h2>
                    <p>{player2.posicion}</p>

                    <div className="compare-profile-info">
                        <span>{player2.club}</span>
                    </div>
                </div>
            </div>


            <div className="compare-table">

                <div className="compare-header">
                    <div>Estadística</div>
                    <div>{player1.nombre}</div>
                    <div>{player2.nombre}</div>
                </div>

                <div className="compare-row">
                    <div>Goles</div>

                    <div className={player1.goles > player2.goles ? "winner" : ""}>
                        {player1.goles}
                    </div>

                    <div className={player2.goles > player1.goles ? "winner" : ""}>
                        {player2.goles}
                    </div>
                </div>

                <div className="compare-row">
                    <div>Asistencias</div>

                    <div className={player1.asistencias > player2.asistencias ? "winner" : ""}>
                        {player1.asistencias}
                    </div>

                    <div className={player2.asistencias > player1.asistencias ? "winner" : ""}>
                        {player2.asistencias}
                    </div>
                </div>

                
                <div className="compare-row">
                    <div>Minutos</div>

                    <div className={player1.minutos > player2.minutos ? "winner" : ""}>
                        {player1.minutos}
                    </div>

                    <div className={player2.minutos > player1.minutos ? "winner" : ""}>
                        {player2.minutos}
                    </div>
                </div>
            </div>

            <div className="compare-chart-card">
                <h2>Comparación visual</h2>

                <ResponsiveContainer width="100%" height={420}>
                    <BarChart data={comparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis
                            dataKey="estadistica"
                            tick={{
                                fill: "#ffffff",
                                fontSize: 14,
                                fontWeight: 600,
                            }}
                        />

                        <YAxis
                            tick={{
                                fill: "#ffffff",
                                fontSize: 13,
                            }}
                        />

                        <Tooltip
                            cursor={{ fill: "transparent" }}
                            contentStyle={{
                                background: "#0b4ea2",
                                border: "none",
                                borderRadius: "12px",
                                color: "#fff",
                            }}
                        />

                        <Legend
                            formatter={(value) => (
                                <span style={{ color: "#ffffff" }}>
                                    {value}
                                </span>
                            )}
                            wrapperStyle={{
                                color: "#ffffff",
                                fontSize: "14px",
                                fontWeight: "600",
                            }}
                        />

                        <Bar
                            dataKey="jugador1" name={player1.nombre}
                            fill="#1694ff"
                            radius={[6, 6, 0, 0]}
                        />

                        <Bar
                            dataKey="jugador2" name={player2.nombre}
                            fill="#7dd3fc"
                            radius={[6, 6, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>

        </main>
    );
}