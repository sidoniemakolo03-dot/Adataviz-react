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
        {antennes.map((antenne) => (
          <Carte
            key={antenne.id}
            arrondissement={antenne.arrondissements}
            opérateur={antenne.operateur}
            type={antenne.type}
            adresse={antenne.adresse}
          />
        ))}
      </main>
    </>
  );
}

export default App;
