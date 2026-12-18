import React from "react";
import { Link } from "react-router-dom";

export default function DashboardEntrenador() {
  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    user = null;
  }

  const nombre =
    user?.nombreCompleto?.split(" ")[0] ||
    user?.nombre?.split(" ")[0] ||
    user?.name?.split(" ")[0] ||
    "Entrenador";

  return (
    <main style={{
      maxWidth: "1100px",
      margin: "0 auto",
      padding: "50px 24px",
      color: "white"
    }}>
      <h1>Panel del Entrenador</h1>
      <p style={{ fontSize: "18px" }}>
        ¡Bienvenido, {nombre}!
      </p>
      <p>
        Explorá jugadores, consultá sus perfiles deportivos
        y analizá su rendimiento.
      </p>

      <section style={{
        background: "rgba(255,255,255,0.12)",
        padding: "30px",
        borderRadius: "16px",
        marginTop: "30px"
      }}>
        <h2>Explorar jugadores</h2>
        <p>
          Consultá perfiles, posiciones, clubes y estadísticas.
        </p>
        <Link to="/jugadores" style={{
          display: "inline-block",
          background: "#1694ff",
          color: "white",
          padding: "12px 22px",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "bold"
        }}>
          Ver jugadores
        </Link>
      </section>
    </main>
  );
}
