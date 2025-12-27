import Layout from "../Layout/Layout";

function Configuracion(){

    const configuraciones = [
  {
    id:1,
    clave: "IVA",
    valor: 0.16,
    descripcion: "Impuesto al Valor Agregado"
  },
  {
    id:2,
    clave: "PRECIO_MENSUALIDAD",
    valor: 500,
    descripcion: "Precio mensual del gimnasio"
  },
  {
    id:3,
    clave: "PRECIO_INSCRIPCION",
    valor: 300,
    descripcion: "Costo de inscripción"
  },
  {
    id:4,
    clave: "PASE_1_DIA",
    valor: 50,
    descripcion: "Pase casual por 1 día"
  },
  {
    id:5,
    clave: "PASE_1_SEMANA",
    valor: 200,
    descripcion: "Pase casual por 1 semana"
  },
  {
    id:6,
    clave: "PASE_15_DIAS",
    valor: 350,
    descripcion: "Pase casual por 15 días"
  }
];

    return(
        <Layout>
            <h1 className="text-3xl font-bold mb-8">Configuracion</h1>

            <div>
                <table>
                    <thead className="bg-gray-200">
                        <tr>
                            <th className="text-left px-4 py-3">id</th>
                            <th className="text-left px-4 py-3">Clave</th>
                            <th className="text-left px-4 py-3">valor</th>
                            <th className="text-left px-4 py-3">Descripcion</th>
                            <th className="px-4 py-3">Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {configuraciones.map((c)=>(
                            <tr key={c.id} className="border-b hover:bg-gray-100 transition">
                                <td className="px-4 py-3">{c.id}</td>
                                <td className="px-4 py-3">{c.clave}</td>
                                <td className="px-4 py-3">{c.valor}</td>
                                <td className="px-4 py-3">{c.descripcion}</td>
                                <td className="px-4 py-3">
                                    <button className="bg-blue-500 text-white hover:bg-blue-600 px-3 py-1 rounded-lg">Editar valor</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Layout>
    )
}

export default Configuracion;