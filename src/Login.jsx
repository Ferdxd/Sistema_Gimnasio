import { useState } from "react";
import {useNavigate} from "react-router-dom";

function Login(){
    const navegar=useNavigate();
    const [email, setEmail]=useState("");
    const [password, setPassword]=useState("");
    const [mensaje,setMensaje]=useState("");

    function IniciarSesion(e){
        e.preventDefault();

        if(email===""||password===""){
            setMensaje("Por favor llena todos los campos");
            return;
        }

        //posteriormente se hara login real con Firebase
        setMensaje("Intentando Iniciar Sesion....");
        navegar("/dashboard");
    }
    return(
        <div className="w-80 bg-gray-800 p-6 rounded-xl shadow-lg text-center" style={{width:"300px", margin:"50px auto",textAlign:"center"
        }}>
            <h1 className="text-5xl text-red-500">Sistema Gimnasio</h1>

            <h2 className="text-3xl font-bold text-white mb-4">Iniciar Sesión</h2>

            <form onSubmit={IniciarSesion}>
                <input
                type="email"
                className="w-full p-3 mt-3 rounded bg-gray-700 text-white focus:outline-none"
                placeholder="correo"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                style={{width:"100%",padding:"10px",marginTop:"10px"}}/>

                <input
                type="password"
                placeholder="Contraseña"
                className="w-full p-3 mt-3 rounded bg-gray-700 text-white focus:outline-none"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                style={{width:"100%",padding:"10px",marginTop:"10px"}}
                />

                <button 
                type="submit"
                className="w-full p-3 mt-4 bg-blue-600 hover:bg-blue-700 rounded text-white font-semibold"
                style={{width:"100%",
                    padding:"10px",
                    marginTop:"10px",
                    background:"black",
                    color:"white",
                }}>
                    Entrar
                </button>
                </form>
                <p className="mt-4 text-red-400">{mensaje}</p>

        </div>
    );
}

export default Login;