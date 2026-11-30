import { useState } from "react";


function Entete() {
  const [ouvert, setOuvert] = useState(false);
  const nom = "Antenne Relais";

  return (
    <header className="entete">
      <button
        type="button"
        className="entete-image-button"
        aria-expanded={ouvert}
        onClick={() => setOuvert((estOuvert) => !estOuvert)}
      >
        <img src="../assets/image/photo-antenne-relais.png" alt="Antennerelais" className="entete-image" />
      </button>
      <div className="entete-texte">
        <h1>Adataviz-React</h1>
        <p>Carte schématique, filtres et graphique par arrondissement</p>
        {ouvert && <p>{nom}</p>}
      </div>

      
    </header>
  );
}

export default Entete;