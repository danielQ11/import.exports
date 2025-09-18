import { usuarios } from "@/utils/users";
import { useRouter } from "next/router";
import { useState } from "react";

export default function Home() {
  const router = useRouter();

  const goBack = () => {
    router.back();
  };
  

  const handleClick = () => {
    if (user == "" || password == "") {
      alert("debe ingresar usuario y contraseña");
    }
    
     const userfound = usuarios.find((item) => item.name == user);

    if (!userfound) {
      alert("usuario o contraseña incorrectos");
    }
    
    if (userfound?.password == password){
        router.push("/")
        } else {
          setPassword("");
          setUser("");
          alert("usuario o contraseña incorrectos")
        }
  };

  const [user, setUser] = useState("nombre inicial");
  const [password, setPassword] = useState("");

  return (
    <div className="flex items-center justify-center h-screen bg-black">
      <div className="flex flex-col gap-6 max-w-sm mx-auto p-6 bg-black border border-white rounded-lg shadow">
        <h1 className="text-2xl font-bold text-white">Formulario</h1>
        <div className="relative flex flex-col">
          <label className="font-medium text-white">Usuario</label>

          
          <input
            value={user}
            onChange={(e) => setUser(e.target.value)}
            type="text"
            placeholder="Ingresa tu usuario"
            className="peer p-2 bg-black text-white placeholder:text-gray-400  focus:outline-none"
          />

         
          <span
            className="absolute bottom-0 left-0 h-[2px] bg-violet-600 
               w-0 transition-all duration-300 
               peer-hover:w-full peer-focus:w-full"
          ></span>
        </div>
        
        <div className="flex flex-col gap-6">
          
          <div className="relative flex flex-col">
            <label className="font-medium text-white">Contraseña</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Ingresa tu contraseña"
              className="peer p-2 bg-black text-white placeholder:text-gray-400 focus:outline-none"
            />
            <span
              className="absolute bottom-0 left-0 h-[2px] bg-violet-600 
                 w-0 transition-all duration-300 
                 peer-hover:w-full peer-focus:w-full"
            ></span>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={handleClick}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Ir al Index
          </button>
          <button
            onClick={goBack}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
          >
            Volver
          </button>
        </div>
      </div>
    </div>
  );
}

// /e:React.ChangeEvent<HtmlInputElement>)=>{
//  setPassWord(else.target.value)
// }
