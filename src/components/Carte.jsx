import { useState } from "react";

function estRenseigne(valeur) {
  return valeur !== null && valeur !== undefined && valeur !== "";
}
function Carte({ antenne, arrondissement, adresse, type, operateur }) {
  const [ouvert, setOuvert] = useState(false);
  
  const operateursListe = Array.isArray(antenne?.operateurs)
    ? antenne.operateurs.filter((op) => estRenseigne(op))
    : [];
  return (
    <article className="card antenne">
      {estRenseigne(adresse) && <p className="antenne-adresse">{adresse}</p>}
      {estRenseigne(arrondissement) && (
        <p className="antenne-cp">{arrondissement}</p>
      )}
      {estRenseigne(operateur) && (
        <p className="antenne-operateur">{operateur}</p>
      )}
      {estRenseigne(type) && <p className="antenne-type">{type}</p>}

      <button
        type="button"
        aria-expanded={ouvert}
        onClick={() => setOuvert((estOuvert) => !estOuvert)}
      >
        {ouvert ? "Masquer les détails" : "Voir les détails"}
      </button>

      {ouvert && antenne && (
        <div className="antenne-details">
          {/* Champs supplémentaires de l'antenne */}
          <p>Détails de l'antenne</p>
          {estRenseigne(antenne.support) && (
            <p>Support : {antenne.support}</p>
          )}
          {estRenseigne(antenne.hauteur) && (
            <p>Hauteur : {antenne.hauteur} m</p>
          )}
          {estRenseigne(antenne.date) && <p>Date : {antenne.date}</p>}

          <article className="card Operateur">
            <p>Opérateurs</p>
            {operateursListe.length > 0 ? (
              <ul>
                {operateursListe.map((op, index) => (
                 <li key={`${op}-${index}`}>{op}</li>
                  ))}
              </ul>
  ) : (
    <p>Aucun opérateur renseigné</p>
  )}
</article>
        </div>
      )}
    </article>
  );
}

export default Carte;