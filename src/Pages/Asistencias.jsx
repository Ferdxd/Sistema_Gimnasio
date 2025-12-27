import Layout from "../Layout/Layout";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";



function ASistencias(){
    const asistencia=[
        {
            id:1,
            idCliente:1,
            Nombre:"Leonardo Roberto",
            Apellidos:"Dicaprio Perez",
            Fecha:"2025-02-06",
            Hora:"08:00"
        },
                {
            id:1,
            idCliente:1,
            Nombre:"Leonardo Roberto",
            Apellidos:"Dicaprio Perez",
            Fecha:"2025-02-06",
            Hora:"08:00"
        },
                {
            id:1,
            idCliente:1,
            Nombre:"Leonardo Roberto",
            Apellidos:"Dicaprio Perez",
            Fecha:"2025-02-06",
            Hora:"08:00"
        }
    ]
    return(
        <Layout>
            <h1 className="font-bold mb-5 text-3xl">Asistencias</h1>

            <div className="mb-3">
                <label className="px-4 py-3">idCliente</label>
                <input className="w-12 bg-white"/>
                <label className="px-4 py-3">Fecha</label>
                <input type="date" className="bg-white"/>
                <label className="px-4 py-3">Nombre</label>
                <input className="w-30 bg-white"/>
                <label className="px-4 py-3">Apellidos</label>
                <input className="w-30 bg-white"/>
                <button className="bg-white m-4"><MagnifyingGlassIcon className="w-4 h-4"/></button>
                <button className="bg-green-600 text-white hover:bg-green-700 text-sm m-2">Registrar Asistencia</button>
            </div>
            <div className="overflow-x-auto">
                    <table className="bg-white rounded-lg shadow w-full">
                    <thead className="bg-gray-200 text-gray-700">
                        <tr>
                            <th className="text-left px-4 py-3">id</th>
                            <th className="text-left px-4 py-3">idCliente</th>
                            <th className="text-left px-4 py-3">Nombres</th>
                            <th className="text-left px-4 py-3">Apellidos</th>
                            <th className="text-left px-4 py-3">Fecha</th>
                            <th className="text-left px-4 py-3">Hora</th>
                            <th className="px-4 py-3">Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {asistencia.map((a)=>(
                            <tr key={a.id} className="border-b hover:bg-gray-100 transition">
                                <td className="px-4 py-3">{a.id}</td>
                                <td className="px-4 py-3">{a.idCliente}</td>
                                <td className="px-4 py-3">{a.Nombre}</td>
                                <td className="px-4 py-3">{a.Apellidos}</td>
                                <td className="px-4 py-3">{a.Fecha}</td>
                                <td className="px-4 py-3">{a.Hora}</td>
                                <td className="px-4 py-3 text-center">
                                    <button className="px-3 py-1 text-white mr-2 rounded-lg bg-blue-500 hover:bg-blue-600">Editar</button>
                                    <button className="px-3 py-1 text-white mr-2 rounded-lg bg-red-500 hover:bg-red-600">Eliminar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Layout>
    )
}

export default ASistencias;