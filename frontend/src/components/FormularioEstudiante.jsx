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
    <div className="card shadow mb-4">
      <div className="card-body">
        <h4 className="mb-3">Registrar Estudiante</h4>

        <form onSubmit={handleSubmit}>
          <div className="row">

            <div className="col-md-6 mb-3">
              <input
                className="form-control"
                name="nombres"
                placeholder="Nombres"
                value={form.nombres}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <input
                className="form-control"
                name="apellidos"
                placeholder="Apellidos"
                value={form.apellidos}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <input
                type="date"
                className="form-control"
                name="fechaNacimiento"
                value={form.fechaNacimiento}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <input
                className="form-control"
                name="telefono"
                placeholder="Teléfono"
                value={form.telefono}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-12 mb-3">
              <input
                className="form-control"
                name="direccion"
                placeholder="Dirección"
                value={form.direccion}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <button className="btn btn-primary w-100">
            Guardar Estudiante
          </button>
        </form>
      </div>
    </div>
  );
}
