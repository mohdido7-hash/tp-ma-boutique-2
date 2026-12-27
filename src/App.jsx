import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Section from "./components/Section.jsx";
import CategoryFilter from "./components/CategoryFilter.jsx";
import ProductList from "./components/ProductList.jsx";
import Panier from "./components/Panier.jsx";
import produits, { categories } from "./data/produits.js";
import "./App.css";

const App = () => {
  const [panier, setPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);
  const [categorie, setCategorie] = useState("tous");

  const ajouterAuPanier = (produit) => {
    if (panier.some((article) => article.id === produit.id)) {
      return;
    }
    setPanier([...panier, produit]);
  };

  const supprimerDuPanier = (id) => {
    setPanier(panier.filter((article) => article.id !== id));
  };

  const basculerFavori = (id) => {
    if (favoris.includes(id)) {
      setFavoris(favoris.filter((favId) => favId !== id));
    } else {
      setFavoris([...favoris, id]);
    }
  };

  const produitsFiltres =
    categorie === "tous"
      ? produits
      : produits.filter((produit) => produit.category === categorie);

  return (
    <div id="accueil" className="app">
      <Header nbArticles={panier.length} />

      <main className="contenu">
        <Section titre="Catégories">
          <CategoryFilter
            categories={categories}
            categorieActive={categorie}
            onSelectCategorie={setCategorie}
          />
        </Section>

        <div id="produits">
          <Section titre="Nos produits">
            <ProductList
              produits={produitsFiltres}
              ajouterAuPanier={ajouterAuPanier}
              favoris={favoris}
              basculerFavori={basculerFavori}
            />
          </Section>
        </div>

        <div id="panier">
          <Section titre="Mon panier">
            <Panier panier={panier} supprimerDuPanier={supprimerDuPanier} />
          </Section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
