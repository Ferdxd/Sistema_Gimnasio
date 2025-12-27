import { Routes, Route } from "react-router-dom";
import Login from "./Login";
import Dashboard from "./Pages/Dashboard";
import Clientes from "./Pages/Clientes"
import Empleados from "./Pages/Empleados";
import Finanzas from "./Pages/Finanzas";
import ASistencias from "./Pages/Asistencias";
import Configuracion from "./Pages/Configuracion";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/clientes" element={<Clientes/>}/>
      <Route path="/empleados" element={<Empleados/>} />
      <Route path="/finanzas" element={<Finanzas/>}/>
      <Route path="/asistencias" element={<ASistencias/>}/>
      <Route path="/configuracion" element={<Configuracion/>}/>
      

    </Routes>
  );
}

export default App;
