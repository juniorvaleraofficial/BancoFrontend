import { useState } from "react";
import { crearEstudiante } from "../services/estudianteService";

export default function FormularioEstudiante({ onSuccess }) {
  const [form, setForm] = useState({
    nombres: "",
    apellidos: "",
    fechaNacimiento: "",
    direccion: "",
    telefono: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await crearEstudiante(form);
    setForm({
      nombres: "",
      apellidos: "",
      fechaNacimiento: "",
      direccion: "",
      telefono: "",
    });
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registrar Estudiante</h2>

      <input name="nombres" placeholder="Nombres" value={form.nombres} onChange={handleChange} required />
      <input name="apellidos" placeholder="Apellidos" value={form.apellidos} onChange={handleChange} required />
      <input type="date" name="fechaNacimiento" value={form.fechaNacimiento} onChange={handleChange} required />
      <input name="direccion" placeholder="Dirección" value={form.direccion} onChange={handleChange} required />
      <input name="telefono" placeholder="Teléfono" value={form.telefono} onChange={handleChange} required />

      <button type="submit">Guardar</button>
    </form>
  );
}
