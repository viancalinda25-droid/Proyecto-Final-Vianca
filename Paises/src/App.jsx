// src/App.jsx
// Vianca Nohemi Rubio Amarillas 
import { useEffect, useState } from "react";
import "./App.css"; 
import TarjetaPais from "./components/TarjetaPais.jsx";

function App() 
{
    const [paises, setPaises] = useState([]);
    
    useEffect(() => 
    {
        const urlAPI =
            "https://restcountries.com/v3.1/all?fields=name,flags,capital,currencies,languages,population";
        
        fetch(urlAPI)
            .then(respuesta => respuesta.json())
            .then(datos =>
              {
                setPaises(datos); 
            })
            .catch(error => 
            {
                console.error("Fallo al cargar datos de la API:", error);
            });

    }, []
  ); 

    return (
        <div className="container my-4 sanrioFondo">
            <h1 className="text-center mb-5 tituloCute">Países del Mundo ♡</h1>
            <div className="row justify-content-center">
                {paises.map((pais) => (
                    // ¡Usamos pais.name.common como key!
                    <div className="col-lg-3 col-md-4 col-sm-6 mb-4 d-flex" key={pais.name.common}>
                        <TarjetaPais pais={pais} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;