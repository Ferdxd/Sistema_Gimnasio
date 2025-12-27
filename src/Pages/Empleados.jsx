import { HomeIcon } from "@heroicons/react/24/outline";
import Layout from "../Layout/Layout";
import {
    MagnifyingGlassIcon
} from "@heroicons/react/24/outline"



function Empleados(){
    const empleado=[
        {
            id: 1,
            nombres: "Pedro Pablo",
            apellidos: "Ramirez Castro",
            cargo: "Recepcionista",
            salario: 4000,
            fechaContratacion: "2025-01-01",
            pagoMensual: "2025-02-01",
            estado: "Activo"
        },
         {
            id: 2,
            nombres: "Luis Alejandro",
            apellidos: "Gomez Martinez",
            cargo: "Entrenador",
            salario: 4200,
            fechaContratacion: "2025-01-01",
            pagoMensual: "2025-02-01",
            estado: "Activo"
        },
         {
            id: 3,
            nombres: "Roberto Gabriel",
            apellidos: "Perez Lopez",
            cargo: "Conserje",
            salario: 3800,
            fechaContratacion: "2025-01-01",
            pagoMensual: "2025-02-01",
            estado: "Inactivo"
        },

    ]
    return(
        <Layout>
            <h1 className="text-3xl font-bold mb-5">Empleados</h1>
          
            <form>
                <label className="px-4">Id</label>
                <input className="bg-white mb-5 w-12" type="text" id="idEmpleado" name="idEmpleado"/>
                <label className="px-4">Nombre</label>
                <input className="bg-white mb-5 w-30" type="text" id="nombreEmpleado" name="nombreEmpleado"/>
                <label className="px-4">Apellido</label>
                <input className="bg-white mb-5 w-30" type="text" id="apellidoEmpleado" name="apellidoEmpleado"/>
                <label className="px-4">Cargo</label>
                <input className="bg-white mb-5 w-30"/>
                <button className="bg-white m-4" ><MagnifyingGlassIcon className="w-4 h-4 hover:bg-gray-700"/></button>
                <button className="bg-green-600 hover:bg-green-700 text-white text-sm m-2">Registrar Pago</button>
                <button className="bg-blue-500 hover:bg-blue-600 text-white text-sm">Historial</button>
            </form>


            <div className="overflow-x-auto" >
                <table className="min-w-full bg-white rounded-lg shadow" >
                    <thead>
                        <tr className="bg-gray-200 text-gray-700">
                            <th className="py-3 px-4 text-left">Id</th>
                            <th className="py-3 px-4 text-left">Nombre</th>
                            <th className="py-3 px-4 text-left">Apellidos</th>
                            <th className="py-3 px-4 text-left">Cargo</th>
                            <th className="py-3 px-4 text-left">Salario</th>
                            <th className="py-3 px-4 text-left">FechaContratacion</th>
                            <th className="py-3 px-4 text-left">Pago Mensual</th>
                            <th className="py-3 px-4 text-left">Estado</th>
                            <th className="py-3 px-4 text-left">Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {empleado.map((e)=>(
                            <tr key={e.id} className="border-b hover:bg-gray-100 transition">
                               <td className="py-3 px-4">{e.id}</td>
                                <td className="py-3 px-4">{e.nombres}</td>
                                <td className="py-3 px-4">{e.apellidos}</td>
                                <td className="py-3 px-4">{e.cargo}</td>
                                <td className="py-3 px-4">{e.salario}</td>
                                <td className="py-3 px-4">{e.fechaContratacion}</td>
                                <td className="py-3 px-4">{e.pagoMensual}</td>
                                <td className="py-3 px-4">
                                <span
                                    className={`
                                    px-2 py-1 rounded text-white text-sm
                                    ${
                                        e.estado === "Activo"
                                        ? "bg-green-500"
                                        : "bg-red-500"
                                    }
                                    `}
                                >
                                    {e.estado}
                                </span>
                                </td>
                                <td className="py-3 px-4 text-center">
                                    <button className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 mr-2">Editar</button>
                                    <button className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 mr-2">Desactivar</button>

                                </td>
                            </tr>
                        ))}
                    </tbody>
                
                    

                </table>

            </div>
        </Layout>
    );
}

export default Empleados;