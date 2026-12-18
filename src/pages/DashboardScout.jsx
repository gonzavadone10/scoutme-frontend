import React from "react";
import { Link } from "react-router-dom";

export default function DashboardScout() {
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
    "Scout";

  const tarjeta = {
    background: "rgba(255,255,255,0.12)",
    padding: "30px",
    borderRadius: "16px"
  };

  const boton = {
    display: "inline-block",
    background: "#1694ff",
    color: "white",
    padding: "12px 22px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold"
  };

  return (
    <main style={{
      maxWidth: "1100px",
      margin: "0 auto",
      padding: "50px 24px",
      color: "white"
    }}>
      <h1>Panel del Scout</h1>
      <p style={{ fontSize: "18px" }}>
        ¡Bienvenido, {nombre}!
      </p>
      <p>
        Descubrí talentos, analizá perfiles deportivos
        y compará el rendimiento de los jugadores.
      </p>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "24px",
        marginTop: "30px"
      }}>
        <div style={tarjeta}>
          <h2>Explorar jugadores</h2>
          <p>
            Consultá perfiles, clubes, posiciones
            y estadísticas deportivas.
          </p>
          <Link to="/jugadores" style={boton}>
            Ver jugadores
          </Link>
        </div>

        <div style={tarjeta}>
          <h2>Comparar jugadores</h2>
          <p>
            Compará estadísticas y rendimiento
            mediante gráficos visuales.
          </p>
          <Link to="/compare" style={boton}>
            Comparar jugadores
          </Link>
        </div>
      </section>
    </main>
  );
}
