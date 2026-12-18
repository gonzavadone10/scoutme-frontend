import React from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const primerNombre =
    user?.nombreCompleto?.split(" ")[0] ||
    user?.nombre?.split(" ")[0] ||
    user?.name?.split(" ")[0] ||
    "";

  const cerrarSesion = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
    window.location.reload();
  };

  if (location.pathname === "/login" || location.pathname === "/register") {
    return null;
  }

  const linkClass = ({ isActive }) => (isActive ? "active" : "");

  return (
    <header className="navbar-wrapper">
      <nav className="navbar">
        <div className="navbar-left">
          <div className="logo-circle" />
          <span className="logo-text">SCOUTME</span>
        </div>

        <div className="nav-links">
          <NavLink to="/" end className={linkClass}>
            Inicio
          </NavLink>

          <NavLink to="/jugadores" className={linkClass}>
            Jugadores
          </NavLink>

          {user?.role === "Admin" && (
            <NavLink to="/admin" className={linkClass}>
              Panel Admin
            </NavLink>
          )}

          {user?.role === "Entrenador" && (
            <NavLink to="/entrenador" className={linkClass}>
              Panel Entrenador
            </NavLink>
          )}

          {user?.role === "Scout" && (
            <NavLink to="/scout" className={linkClass}>
              Panel Scout
            </NavLink>
          )}

          {user?.role === "Jugador" && (
            <NavLink to="/mi-perfil" className={linkClass}>
              Mi Perfil
            </NavLink>
          )}

          <NavLink to="/quienes-somos" className={linkClass}>
            Quiénes Somos
          </NavLink>

          <NavLink to="/contacto" className={linkClass}>
            Contacto
          </NavLink>
        </div>

        <div className="nav-actions">
          {user ? (
            <>
              <span className="navbar-user">
                👤 {primerNombre}
              </span>

              <button className="btn-nav-primary" onClick={cerrarSesion}>
                Cerrar sesión
              </button>
            </>
          ) : (
            <button
              className="btn-nav-primary"
              onClick={() => navigate("/login")}
            >
              Iniciar sesión
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}