// src/components/TarjetaPais.jsx
// Vianca Nohemi Rubio Amarillas 

function TarjetaPais({ pais }) 
{
    const getFirstLang = () => {
        if (!pais?.languages) return "N/A";
        return Object.values(pais.languages)[0] || "N/A";
    };
    //moneda
    const getSingleCurrency = () => 
        {
        if (!pais?.currencies) return "N/A";
        const first = Object.values(pais.currencies)[0];
        return first ? `${first.name} (${first.symbol || 'S/D'})` : "N/A";
        };
    return (
        <div className="card border-0 tarjetaCute h-100">
            <img
                src={pais?.flags?.png || ""}
                alt={`Bandera de ${pais?.name?.common || "N/A"}`}
                className="card-img-top imgBandera" 
                style={{ height: '180px', objectFit: 'cover' }} 
            />
            <div className="card-body d-flex flex-column">
                <h5 className="card-title text-center nombrePaisCute mb-3">
                    {pais?.name?.common || "N/A"}
                </h5>
                <p className="card-text mb-1"><strong>Capital:</strong> {pais?.capital?.[0] || "N/A"}</p>
                <p className="card-text mb-1">
                    <strong>Población:</strong> {pais?.population?.toLocaleString('es-MX') || "N/A"}
                </p>
                <p className="card-text mb-1"><strong>Idioma Principal:</strong> {getFirstLang()}</p>
                <p className="card-text mb-1"><strong>Moneda Principal:</strong> {getSingleCurrency()}</p>
            </div>
        </div>
    );
}
export default TarjetaPais;