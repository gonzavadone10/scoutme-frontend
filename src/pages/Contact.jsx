import React, { useState } from "react";

export default function Contact() {
  const [estado, setEstado] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviarMensaje(e) {
    e.preventDefault();
    setEnviando(true);
    setEstado("");

    const form = e.currentTarget;
    const datos = Object.fromEntries(new FormData(form));

    try {
      const respuesta = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });

      if (!respuesta.ok) {
        throw new Error("No se pudo enviar el mensaje");
      }

      setEstado("Mensaje enviado correctamente");
      form.reset();
    } catch (error) {
      setEstado("Error al enviar el mensaje. Intentá nuevamente.");
    } finally {
      setEnviando(false);
    }
  }
  return (
    <main className="main-container">
      <h1 className="page-title">Contacto</h1>

      <section className="contact-layout">
        {/* Formulario */}
        <div className="card">
          <form onSubmit={enviarMensaje}>
            <div className="form-group">
              <label className="form-label">Nombre</label>
              <input className="form-input" type="text" name="nombre" required />
            </div>

            <div className="form-group">
              <label className="form-label">Correo electrónico</label>
              <input className="form-input" type="email" name="email" required />
            </div>

            <div className="form-group">
              <label className="form-label">Asunto</label>
              <input className="form-input" type="text" name="asunto" required />
            </div>

            <div className="form-group">
              <label className="form-label">Mensaje</label>
              <textarea className="form-input" name="mensaje" required />
            </div>

            <button type="submit" className="btn-primary" disabled={enviando}>
              {enviando ? "Enviando..." : "Enviar"}
            </button>
            {estado && <p role="status">{estado}</p>}
          </form>
        </div>

        {/* Información de contacto + mapa */}
        <div className="card contact-info-block">
          <h2 className="section-title">Información de Contacto</h2>

          <div className="contact-item">
            <span className="contact-icon">📍</span>
            <span>Dirección: Av. Santa Fe 1452, CABA</span>
          </div>

          <div className="contact-item">
            <span className="contact-icon">✉️</span>
            <span>Email: contacto@scoutme.com</span>
          </div>

          <div className="contact-item">
            <span className="contact-icon">📞</span>
            <span>Teléfono: +54 11 4523-8871</span>
          </div>

          <div className="contact-item">
            <span className="contact-icon">⏰</span>
            <span>Horarios: Lunes a viernes de 9 a 18 hs</span>
          </div>

          <div className="contact-map">
            <iframe
              title="Mapa ScoutMe"
              src="https://www.google.com/maps?q=Av.+Santa+Fe+1452,+CABA&output=embed"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>
    </main>
  );
}
