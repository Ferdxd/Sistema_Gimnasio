import Layout from "../Layout/Layout";

import {
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  CalculatorIcon,
} from "@heroicons/react/24/solid";


function Dashboard() {
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Panel del Gimnasio</h1>
      <h2 className="text-2xl font-bold mb-5">Informacion Clientes</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-5">
        
        <div className="p-6 bg-white shadow rounded-lg flex items-center gap-4 
        transition-transform transition-shadow duration-300
        hover:-translate-y-1 hover:shadow-xl animate-fade-in-up">
          <CheckCircleIcon className="h-10 w-10 text-green-500 transition-transform transition-shadow duration-700 hover:rotate-[360deg]" />
          <div>
            <h2 className="text-xl font-bold">Clientes activos</h2>
            <p className="text-gray-600 text-3xl mt-2">32</p>
          </div>
        </div>

        <div className="p-6 bg-white shadow rounded-lg flex items-center gap-4 transition-transform 
        transition-shadow duration-300 hover:-translate-y-1 
        hover:shadow-xl animate-fade-in-up">
          <ClockIcon className="h-10 w-10 text-yellow-500 transition-transform transition-shadow duration-700 hover:rotate-[360deg]" />
          <div>
            <h2 className="text-xl font-bold">Por vencer</h2>
            <p className="text-gray-600 text-3xl mt-2">8</p>
          </div>
        </div>

        <div className="p-6 bg-white shadow rounded-lg flex items-center gap-4 transition-transform 
        transition-shadow duration-300 hover:-translate-y-1 
        hover:shadow-xl animate-fade-in-up">
          <XCircleIcon className="h-10 w-10 text-red-500 transition-transform transition-shadow duration-700 hover:rotate-[360deg]" />
          <div>
            <h2 className="text-xl font-bold">Vencidos</h2>
            <p className="text-gray-600 text-3xl mt-2">5</p>
          </div>
        </div>

      </div>
      <h2 className="text-2xl mb-5 font-bold">Información Financiera</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="p-6 bg-white shadow rounded-lg flex items-center gap-4 
        transition-transform transition-shadow duration-300
        hover:-translate-y-1 hover:shadow-xl animate-fade-in-up">
          <ArrowTrendingUpIcon className="h-10 w-10 text-green-500 transition-transform transition-shadow duration-700 hover:rotate-[360deg]" />
          <div>
            <h2 className="text-xl font-bold">Ingresos</h2>
            <p className="text-gray-600 text-3xl mt-2">Q12,000</p>
          </div>
        </div>

         <div className="p-6 bg-white shadow rounded-lg flex items-center gap-4 
        transition-transform transition-shadow duration-300
        hover:-translate-y-1 hover:shadow-xl animate-fade-in-up">
          <ArrowTrendingDownIcon className="h-10 w-10 text-red-500 transition-transform transition-shadow duration-700 hover:rotate-[360deg]" />
          <div>
            <h2 className="text-xl font-bold">Gastos</h2>
            <p className="text-gray-600 text-3xl mt-2">Q5,000</p>
          </div>
        </div>

         <div className="p-6 bg-white shadow rounded-lg flex items-center gap-4 
        transition-transform transition-shadow duration-300
        hover:-translate-y-1 hover:shadow-xl animate-fade-in-up">
          <CalculatorIcon className="h-10 w-10 text-green-500 transition-transform transition-shadow duration-700 hover:rotate-[360deg]" />
          <div>
            <h2 className="text-xl font-bold">Ganancias</h2>
            <p className="text-gray-600 text-3xl mt-2">Q7,000</p>
          </div>
        </div>

      </div>
    </Layout>
  );
}

export default Dashboard;
