import FormularioEstudiante from "./components/FormularioEstudiante";
import ListaEstudiantes from "./components/ListaEstudiantes";
import { useState } from "react";

function App() {
  const [refresh, setRefresh] = useState(false);

  const recargar = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="container mt-5">

      <div className="text-center mb-4">
        <h1 className="fw-bold">Sistema de Registro de Contactos</h1>
        <p className="text-muted">Programación Web II</p>
      </div>

      <FormularioEstudiante onSuccess={recargar} />
      <ListaEstudiantes key={refresh} />

    </div>
  );
}

export default App;
