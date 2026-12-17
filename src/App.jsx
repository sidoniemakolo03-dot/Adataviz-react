import { useEffect, useState } from "react";
import "./App.css";
import Carte from "./components/Carte";
import Entete from "./components/Entete";
import { donnees as donneesInitiales } from "./donnees.js";
import { formatData } from "./utils.js";

const url =
  "https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/antennes-relais/records?limit=20";

function App() {
  const [antennes, setAntennes] = useState(donneesInitiales);
  useEffect(() => {
    const charger = async () => {
      try {
        const reponse = await fetch(url);
        if (!reponse.ok) {
          throw new Error("Erreur HTTP " + reponse.status);
        }

        const resultat = await reponse.json();
        setAntennes(resultat.results.map(formatData));
      } catch (erreur) {
        console.error("Impossible de charger les antennes relais :", erreur);
      }
    };
    charger();
  }, []);

  return (
    <>
      <Entete />
      <main>
        {antennes.map((antenne, index) => (
          <Carte
            key={antenne.id ?? index}
            antenne={antenne}
            arrondissement={antenne.arrondissement}
            adresse={antenne.adresse}
            operateur={antenne.operateur}
            type={antenne.type}
          />
        ))}
      </main>
   
      <footer>
        <p className="mut">
         Source :{" "}
         <a
            href="https://opendata.paris.fr/explore/assets/antennes-relais/view/"
            target="_blank"
            rel="noopener noreferrer"
         >
            Ville de Paris, Open Data (sites macro-cellulaires)
         </a>
             Licence à vérifier sur la page du jeu de données.
        </p>
      </footer>
    </>
  );
}

export default App;
