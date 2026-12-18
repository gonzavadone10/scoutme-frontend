import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar-nuevo.jsx";
import MyProfile from "./pages/MyProfile";
import Stats from "./pages/Stats";
import Home from "./pages/Home.jsx";
import Players from "./pages/Players.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Login from "./pages/Login-nuevo.jsx";
import Register from "./pages/Register.jsx";
import PlayerProfile from "./pages/PlayerProfile";
import ComparePlayers from "./pages/ComparePlayers";
import CreateProfile from "./pages/CreateProfile";
import AdminDashboard from "./pages/AdminDashboard-nuevo";
import DashboardEntrenador from "./pages/DashboardEntrenador";
import DashboardScout from "./pages/DashboardScout";
import PlayerContact from "./pages/PlayerContact-nuevo";

function RutaPorRol({ rol, children }) {
  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    return <Navigate to="/login" replace />;
  }

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== rol) return <Navigate to="/" replace />;

  return children;
}

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #071a2d 0%, #0b4ea2 45%, #1694ff 100%)",
      }}
    >
      {/* Navbar visible en todas menos login/registro (lo manejamos en Navbar) */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jugadores" element={<Players />} />
        <Route path="/quienes-somos" element={<About />} />
        <Route path="/contacto" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* si escriben cualquier cosa, los mando a inicio */}
        <Route path="*" element={<Home />} />
        <Route path="/jugadores/:id" element={<PlayerProfile />} />
        <Route path="/compare" element={<ComparePlayers />} />
        <Route path="/mi-perfil" element={<MyProfile />} />
        <Route path="/estadisticas" element={<Stats />} />
        <Route path="/crear-perfil" element={<CreateProfile />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route
          path="/entrenador"
          element={
            <RutaPorRol rol="Entrenador">
              <DashboardEntrenador />
            </RutaPorRol>
          }
        />
        <Route
          path="/scout"
          element={
            <RutaPorRol rol="Scout">
              <DashboardScout />
            </RutaPorRol>
          }
        />
        <Route path="/contacto/:id" element={<PlayerContact />} />
      </Routes>
    </div>
  );
}