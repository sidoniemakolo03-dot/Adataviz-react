import { useState } from "react";
function Carte({arrondissement, adresse, type,opérateur}) {
    const [ouvert, setOuvert] = useState(false);
    return (
<div class="carte">
   <h3>{adresse}</h3>
    <p>{arrondissement}</p>
    <p>{type}</p>
    <p>{opérateur}</p>
  <button type="button" onClick={() => setOuvert(!ouvert)}>
        {ouvert ? "Antenne Relais" : "Voir les détails"}
      </button>
    </div>

    
    )
    

};
export default Carte;
