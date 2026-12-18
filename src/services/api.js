const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const headersAutenticados = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Debés iniciar sesión para realizar esta operación");
  }

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

export const registerUser = async (userData) => {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || error.message || "Error al registrarse");
  }

  return res.json();
};

export const loginUser = async (credentials) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || error.message || "Error al iniciar sesión");
  }

  return res.json();
};

// PERFIL
export const getPlayerProfile = async (userId) => {
  const res = await fetch(`${API_URL}/players/${userId}`);
  if (!res.ok) throw new Error("Error al obtener perfil");
  return res.json();
};

export const createPlayerProfile = async (data) => {
  const res = await fetch(`${API_URL}/players`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Error al crear perfil");
  return res.json();
};

export const updatePlayerProfile = async (userId, data) => {
  const res = await fetch(`${API_URL}/players/${userId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Error al actualizar perfil");
  return res.json();
};

// STATS
export const getPlayerStats = async (userId) => {
  const res = await fetch(`${API_URL}/stats/${userId}`);
  if (!res.ok) throw new Error("Error al obtener estadísticas");
  return res.json();
};

export const createPlayerStat = async (data) => {
  const res = await fetch(`${API_URL}/stats`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Error al crear estadística");
  return res.json();
};

export const getPerfil = async (usuarioId) => {
  const res = await fetch(`${API_URL}/perfiles/${usuarioId}`);

  if (!res.ok) {
    throw new Error("Perfil no encontrado");
  }

  return res.json();
};

export const crearPerfil = async (perfil) => {
  const res = await fetch(`${API_URL}/perfiles`, {
    method: "POST",
    headers: headersAutenticados(),
    body: JSON.stringify(perfil),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Error al crear perfil");
  }

  return res.json();
};

export const actualizarPerfil = async (usuarioId, perfil) => {
  const res = await fetch(`${API_URL}/perfiles/${usuarioId}`, {
    method: "PUT",
    headers: headersAutenticados(),
    body: JSON.stringify(perfil),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Error al actualizar perfil");
  }

  return res.json();
};

export const eliminarPerfil = async (usuarioId) => {
  const res = await fetch(`${API_URL}/perfiles/${usuarioId}`, {
    method: "DELETE",
    headers: headersAutenticados(),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Error al eliminar perfil");
  }

  return res.json();
};

// ESTADÍSTICAS CON MYSQL
export const getEstadisticas = async (perfilId) => {
  const res = await fetch(`${API_URL}/estadisticas/${perfilId}`);

  if (!res.ok) {
    throw new Error("Error al obtener estadísticas");
  }

  return res.json();
};

export const crearEstadistica = async (estadistica) => {
  const res = await fetch(`${API_URL}/estadisticas`, {
    method: "POST",
    headers: headersAutenticados(),
    body: JSON.stringify(estadistica),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Error al guardar estadística");
  }

  return res.json();
};

export const eliminarEstadistica = async (id) => {
  const res = await fetch(`${API_URL}/estadisticas/${id}`, {
    method: "DELETE",
    headers: headersAutenticados(),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Error al eliminar estadística");
  }

  return res.json();
};

export const getPerfiles = async () => {
  const res = await fetch(`${API_URL}/perfiles`);

  if (!res.ok) {
    throw new Error("Error al obtener jugadores");
  }

  return res.json();
};

export const getTodosLosPerfiles = async () => {
    const res = await fetch(`${API_URL}/perfiles`);

    if (!res.ok) {
        throw new Error("Error al obtener perfiles");
    }

    return res.json();
};
