import ProductCard from "./ProductCard.jsx";

const ProductList = ({
  produits,
  ajouterAuPanier,
  favoris,
  basculerFavori,
}) => {
  if (produits.length === 0) {
    return <p className="message-vide">Aucun produit</p>;
  }

  return (
    <div className="grille-produits">
      {produits.map((produit) => (
        <ProductCard
          key={produit.id}
          titre={produit.title}
          prix={produit.price}
          image={produit.thumbnail}
          remise={produit.discountPercentage}
          stock={produit.stock}
          estFavori={favoris.includes(produit.id)}
          onBasculerFavori={() => basculerFavori(produit.id)}
          onAjouter={() => ajouterAuPanier(produit)}
        />
      ))}
    </div>
  );
};

export default ProductList;
