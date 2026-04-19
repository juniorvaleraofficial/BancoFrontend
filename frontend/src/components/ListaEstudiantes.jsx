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
    await eliminarEstudiante(id);
    cargar();
  };

  return (
    <div>
      <h2>Lista de Estudiantes</h2>

      <table border="1">
        <thead>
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
              <td>{e.edad}</td>
              <td>{e.direccion}</td>
              <td>{e.telefono}</td>
              <td>
                <button onClick={() => eliminar(e.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
