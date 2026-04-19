import FormularioEstudiante from "./components/FormularioEstudiante";
import ListaEstudiantes from "./components/ListaEstudiantes";
import { useState } from "react";

function App() {
  const [refresh, setRefresh] = useState(false);

  const recargar = () => {
    setRefresh(!refresh);
  };

  return (
    <div>
      <h1>Registro de Contactos</h1>

      <FormularioEstudiante onSuccess={recargar} />
      <ListaEstudiantes key={refresh} />
    </div>
  );
}

export default App;
