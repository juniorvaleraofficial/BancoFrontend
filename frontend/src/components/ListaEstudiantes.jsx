import { useEffect, useState } from "react";
import { getEstudiantes, eliminarEstudiante } from "../services/estudianteService";

export default function ListaEstudiantes() {
  const [estudiantes, setEstudiantes] = useState([]);

  const cargar = async () => {
    const res = await getEstudiantes();
    setEstudiantes(res.data);
  };

  useEffect(() => {
    cargar();
  }, []);

  const eliminar = async (id) => {
    if (confirm("¿Seguro que deseas eliminar este estudiante?")) {
      await eliminarEstudiante(id);
      cargar();
    }
  };

  return (
    <div className="card shadow">
      <div className="card-body">
        <h4 className="mb-3">Lista de Estudiantes</h4>

        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>Nombres</th>
                <th>Apellidos</th>
                <th>Edad</th>
                <th>Dirección</th>
                <th>Teléfono</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {estudiantes.map((e) => (
                <tr key={e.id}>
                  <td>{e.nombres}</td>
                  <td>{e.apellidos}</td>
                  <td>
                    <span className="badge bg-info text-dark">
                      {e.edad} años
                    </span>
                  </td>
                  <td>{e.direccion}</td>
                  <td>{e.telefono}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => eliminar(e.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}
