import{
    HomeIcon,
    UserGroupIcon,
    CreditCardIcon,
    IdentificationIcon,
    CalendarDaysIcon,
    Cog6ToothIcon
    
} from "@heroicons/react/24/outline";
function Layout({children}){
    return(
        <div className="flex min-h-screen bg-gray-100">

            <aside className="w-64 bg-gray-900 text-white p-4">
                <h2 className="p-2 text-3xl font-bold mb-6">Gimnasio</h2>

                <nav className="space-y-3">
                    <a href="/dashboard" className="block p-2 hover:bg-gray-700 rounded">
                    <HomeIcon className="h-5 w-5"/>
                    DashBoard
                    </a>
                    <a href="/clientes" className="block p-2 hover:bg-gray-700 rounded">
                    <UserGroupIcon className="h-5 w-5"/>
                    Cliente
                    </a>
                    <a href='/finanzas'className="block p-2 hover:bg-gray-700 rounded">
                    <CreditCardIcon className="h-5 w-5"/>
                    Finanzas
                    </a>
                    <a href='/asistencias' className="block p-2 hover:bg-gray-700 rounded"> 
                    <CalendarDaysIcon className="h-5 w-5"/>
                    Asistencias
                    </a>
                    <a href='/empleados' className="block p-2 hover:bg-gray-700 rounded"> 
                    <IdentificationIcon className="h-5 w-5"/>
                    Empleados
                    </a>
                    <a href='/configuracion' className="block p-2 hover:bg-gray-700 rounded"> 
                    <Cog6ToothIcon className="h-5 w-5"/>
                    Configuración
                    </a>

                </nav>
                
            </aside>
            <main className="flex-1 p-6 bg-gray-50 text-black">
                {children}
            </main>
        </div>
    )
}

export default Layout;