import Layout from "../Layout/Layout";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

function Clientes() {

  const clientes = [
    {
      id: 1,
      nombre: "Juan Pérez",
      telefono: "5555-0000",
      estado: "Solvente",//Solvente, Pagar Mensualidad, Sin Suscripcion
      pago: "2025-01-01",
      vence: "2025-02-01",
      suscripcion: "2025-01-01"
    },
    {
      id: 2,
      nombre: "Ana López",
      telefono: "5555-1111",
      estado: "Pagar Mensualidad",
      pago: "2025-01-10",
      vence: "2025-02-10",
      suscripcion: "2025-01-01"
    },
    {
      id: 3,
      nombre: "Carlos Ramírez",
      telefono: "5555-2222",
      estado: "Suscripcion Vencida",
      pago: "2024-12-15",
      vence: "2025-01-15",
      suscripcion: "2025-01-01"
    },
  ];

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Clientes</h1>
      <form>
        <label className="px-4">Id</label>
        <input className="bg-white w-12 mb-5"/>
        <label className="px-4">Nombre</label>
        <input className="bg-white w-30 mb-5"/>
        <label className="px-4">Apellidos</label>
        <input className="bg-white w-30 mb-5"/>
        <label className="px-4">Estado</label>
        <input className="bg-white w-30 mb-5"/>
        <button className="bg-white m-4"><MagnifyingGlassIcon className="w-4 h-4 hover:bg-gray-700"/></button>
        
        <button className="bg-green-600 text-sm  text-white m-2 hover:bg-green-700">Registrar Pago</button>
        <button className="bg-blue-500 text-sm bg text-white hover:bg-blue-600">Historial</button>
      </form>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow">
          <thead>
            <tr className="bg-gray-200 text-gray-700">
              <th className="py-3 px-4 text-left">Id</th>
              <th className="py-3 px-4 text-left">Nombre</th>
              <th className="py-3 px-4 text-left">Teléfono</th>
              <th className="py-3 px-4 text-left">Suscripcion</th>
              <th className="py-3 px-4 text-left">Estado</th>
              <th className="py-3 px-4 text-left">Pago</th>
              <th className="py-3 px-4 text-left">Vencimiento</th>
              <th className="py-3 px-4 text-center">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {clientes.map((c) => (
              <tr key={c.id} className="border-b hover:bg-gray-100 transition">
                <td className="px-3 px-4">{c.id}</td>
                <td className="py-3 px-4">{c.nombre}</td>
                <td className="py-3 px-4">{c.telefono}</td>
                <td className="py-3 px-4">{c.suscripcion}</td>
                <td className="py-3 px-4">
                  <span
                    className={`
                      px-2 py-1 rounded text-white text-sm
                      ${
                        c.estado === "Solvente"
                          ? "bg-green-500"
                          : c.estado === "Pagar Mensualidad"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }
                    `}
                  >
                    {c.estado}
                  </span>
                </td>
                <td className="py-3 px-4">{c.pago}</td>
                <td className="py-3 px-4">{c.vence}</td>

                <td className="py-3 px-4 text-center">
                  <button className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 mr-2">
                    Editar
                  </button>
                  <button className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600">
                    desactivar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </Layout>
  );
}

export default Clientes;

