import Layout from "../Layout/Layout";
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon, MagnifyingGlassIcon, CalendarDaysIcon} from "@heroicons/react/24/outline";
import { useState } from "react";


function Finanzas(){
  const movimientos = [
  {
    id: 1,
    tipo_movimiento: "INGRESO",
    tipo_categoria: "Sueldo",
    descripcion: "Pago mensual",
    cantidad: 1500,
    fecha: "2025-01-05",
    hora: "08:00"
  },
  {
    id: 2,
    tipo_movimiento: "EGRESO",
    tipo_categoria: "Alimentación",
    descripcion: "Supermercado",
    cantidad: 200,
    fecha: "2025-01-06",
    hora: "18:30"
  },
  {
    id: 3,
    tipo_movimiento: "EGRESO",
    tipo_categoria: "Transporte",
    descripcion: "Taxi",
    cantidad: 25,
    fecha: "2025-01-06",
    hora: "21:10"
  },
  {
    id: 4,
    tipo_movimiento: "INGRESO",
    tipo_categoria: "Venta",
    descripcion: "Venta producto",
    cantidad: 300,
    fecha: "2025-01-07",
    hora: "14:00"
  }
];



    return(
        <Layout>
            <h1 className="text-3xl mb-10 font-bold">Finanzas</h1>
            <div className="w-full">
                <label className="px-4">Id</label>
                <input className="bg-white w-12 mb-5"/>
                <label className="px-4">Tipo Movimiento</label>
                <select className="bg-white">
                  <option value="">--Selecciona--</option>
                  <option value="1">Ingresos</option>
                  <option value="2">Egresos</option>
                </select>
                <label className="px-4">Tipo Categoria</label>
                <input className="bg-white w-28 mb-5"/>
                <label className="px-4">Fecha</label>
                <input type="date" className="bg-white w-30 mb-5 cursor-pointer"/>
                <button type="button" className="m-2 hover:bg-gray-400"><MagnifyingGlassIcon className="h-4 w-4 "/></button>
                <button type="button" className="bg-green-600 text-sm text-white px-3 py-2 hover:bg-green-700">Registrar Movimiento</button>
            </div>
            <div>
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-200">
                    <th className="px-4 py-3 text-left">Id</th>
                    <th className="px-4 py-3 text-left">Tipo Movimientos</th>
                    <th className="px-4 py-3 text-left">Tipo Categoria</th>
                    <th className="px-4 py-3 text-left">Descripcion</th>
                    <th className="px-4 py-3 text-left">Cantidad</th>
                    <th className="px-4 py-3 text-left">Fecha</th>
                    <th className="px-4 py-3 text-left">Hora</th>
                    <th className="px-4 py-3">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {movimientos.map((m)=>(
                    <tr key={m.id} className="border-b hover:bg-gray-100 transition">
                      <td className="py-3 px-4">{m.id}</td>
                      <td className="py-3 px-4">{m.tipo_movimiento}</td>
                      <td className="py-3 px-4">{m.tipo_categoria}</td>
                      <td className="py-3 px-4">{m.descripcion}</td>
                      <td className="py-3 px-4">{m.cantidad}</td>
                      <td className="py-3 px-4">{m.fecha}</td>
                      <td className="py-3 px-4">{m.hora}</td>
                      <td className="py-3 px-4 text-center">
                        <button className="bg-blue-500 hover:bg-blue-600 rounded-lg text-white px-3 py-1 mr-2">Editar</button>
                        <button className="bg-red-500 hover:bg-red-600 rounded-lg text-white px-3 py-1 mr-2">Eliminar</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
        </Layout>
    );
}

/*        
const opciones=["Ingresos","Egresos"];
const [abierto, setAbierto]=useState(false)
const [seleccionado, setSeleccionado]=useState("Ingresos")
        <div className="relative inline-block">
                  <button type="button"
                  onClick={()=>setAbierto(!abierto)}
                  >   {seleccionado}  
                  </button>
                    {abierto &&(
                    <ul className="absolute mt-2 w-40 bg-white border rounded shadow-lg z-10">
                    {opciones.map(opciones=>(
                      <li onClick={()=>{
                        setAbierto(false)
                        setSeleccionado(opciones)
                      }
                      } key={opciones}>{opciones}</li>
                    ))}
                  </ul>
                )}
                </div>*/


export default Finanzas;