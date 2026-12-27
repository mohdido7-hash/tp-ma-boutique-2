const CategoryFilter = ({ categories, categorieActive, onSelectCategorie }) => {
  return (
    <div className="filtre-categories">
      <button
        type="button"
        className={categorieActive === "tous" ? "bouton-categorie actif" : "bouton-categorie"}
        onClick={() => onSelectCategorie("tous")}
      >
        Tous
      </button>
      {categories.map((categorie) => (
        <button
          key={categorie}
          type="button"
          className={categorieActive === categorie ? "bouton-categorie actif" : "bouton-categorie"}
          onClick={() => onSelectCategorie(categorie)}
        >
          {categorie}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
