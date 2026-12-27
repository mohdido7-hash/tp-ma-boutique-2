import { formatPrix } from "../utils/format.js";

const Panier = ({ panier, supprimerDuPanier }) => {
  if (panier.length === 0) {
    return <p className="message-vide">Votre panier est vide</p>;
  }

  const total = panier.reduce((somme, article) => somme + article.price, 0);

  return (
    <div className="panier">
      <ul className="panier-liste">
        {panier.map((article) => (
          <li key={article.id} className="panier-ligne">
            <span className="panier-titre">{article.title}</span>
            <span className="panier-prix">{formatPrix(article.price)}</span>
            <button
              type="button"
              className="bouton-supprimer"
              onClick={() => supprimerDuPanier(article.id)}
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>
      <div className="panier-total">Total : {formatPrix(total)}</div>
    </div>
  );
};

export default Panier;
