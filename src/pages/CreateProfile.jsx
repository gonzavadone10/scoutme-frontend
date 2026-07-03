import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  actualizarPerfil,
  crearPerfil,
  getPerfil,
} from "../services/api";
import "./CreateProfile.css";

export default function CreateProfile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [perfilExistente, setPerfilExistente] = useState(false);
  const [loading, setLoading] = useState(true);

  const [edad, setEdad] = useState("");
  const [posicion, setPosicion] = useState("");
  const [club, setClub] = useState("");
  const [pie, setPie] = useState("");
  const [estadoFisico, setEstadoFisico] = useState("");
  const [biografia, setBiografia] = useState("");

  useEffect(() => {
    const cargarPerfil = async () => {
      if (!user?.id) {
        setLoading(false);
        return;
      }

      try {
        const perfil = await getPerfil(user.id);

        setPerfilExistente(true);
        setEdad(perfil.edad || "");
        setPosicion(perfil.posicion || "");
        setClub(perfil.club || "");
        setPie(perfil.pie_habil || "");
        setEstadoFisico(perfil.estado_fisico || "");
        setBiografia(perfil.biografia || "");
      } catch (error) {
        setPerfilExistente(false);
      } finally {
        setLoading(false);
      }
    };

    cargarPerfil();
  }, [user?.id]);

  const guardarPerfil = async () => {
    if (!user?.id) {
      alert("Primero tenés que iniciar sesión");
      navigate("/login");
      return;
    }

    const perfil = {
      usuarioId: user.id,
      edad,
      posicion,
      club,
      pieHabil: pie,
      estadoFisico,
      biografia,
    };

    try {
      if (perfilExistente) {
        await actualizarPerfil(user.id, perfil);
      } else {
        await crearPerfil(perfil);
      }

      navigate("/mi-perfil");
    } catch (error) {
      alert(error.message || "No se pudo guardar el perfil");
    }
  };

  if (!user) {
    return (
      <main className="create-profile-container">
        <section className="create-profile-card">
          <h1>Crear perfil deportivo</h1>
          <p>Primero tenés que iniciar sesión para crear tu perfil.</p>

          <button onClick={() => navigate("/login")}>
            Iniciar sesión
          </button>
        </section>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="create-profile-container">
        <section className="create-profile-card">
          <h1>Perfil deportivo</h1>
          <p>Cargando datos...</p>
        </section>
      </main>
    );
  }

  return (
    <main className="create-profile-container">
      <section className="create-profile-card">
        <h1>
          {perfilExistente
            ? "Editar perfil deportivo"
            : "Crear perfil deportivo"}
        </h1>

        <div className="create-profile-grid">
          <input
            type="number"
            placeholder="Edad"
            value={edad}
            onChange={(e) => setEdad(e.target.value)}
          />

          <input
            type="text"
            placeholder="Posición"
            value={posicion}
            onChange={(e) => setPosicion(e.target.value)}
          />

          <input
            type="text"
            placeholder="Club actual"
            value={club}
            onChange={(e) => setClub(e.target.value)}
          />

          <input
            type="text"
            placeholder="Pie hábil"
            value={pie}
            onChange={(e) => setPie(e.target.value)}
          />

          <select
  value={estadoFisico}
  onChange={(e) => setEstadoFisico(e.target.value)}
>
  <option value="" disabled>
    Estado físico
  </option>
  <option value="Óptimo">Óptimo</option>
  <option value="En recuperación">En recuperación</option>
  <option value="Lesionado">Lesionado</option>
</select>
        </div>

        <textarea
          placeholder="Biografía deportiva"
          value={biografia}
          onChange={(e) => setBiografia(e.target.value)}
        />

        <button onClick={guardarPerfil}>
          {perfilExistente ? "Guardar cambios" : "Guardar perfil"}
        </button>
      </section>
    </main>
  );
}