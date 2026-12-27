import { formatPrix } from "../utils/format.js";

const ProductCard = ({
  titre,
  prix,
  image,
  remise,
  stock,
  estFavori,
  onBasculerFavori,
  onAjouter,
}) => {
  return (
    <article className="carte-produit">
      <div className="badges">
        {remise > 10 && <span className="badge badge-promo">Promo</span>}
        {stock < 10 && <span className="badge badge-stock">Stock limité</span>}
      </div>

      <img src={image} alt={titre} className="carte-image" />
      <h3 className="carte-titre">{titre}</h3>
      <p className="carte-prix">{formatPrix(prix)}</p>

      <div className="carte-actions">
        <button
          type="button"
          className={estFavori ? "bouton-favori actif" : "bouton-favori"}
          onClick={onBasculerFavori}
          aria-label="Favori"
        >
          {estFavori ? "♥" : "♡"}
        </button>
        <button type="button" className="bouton-ajouter" onClick={onAjouter}>
          Ajouter au panier
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
