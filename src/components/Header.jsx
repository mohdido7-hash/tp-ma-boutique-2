const Header = ({ nbArticles }) => {
  return (
    <header className="header">
      <div className="header-logo">Ma Boutique</div>
      <nav className="header-nav">
        <a href="#accueil">Accueil</a>
        <a href="#produits">Produits</a>
        <a href="#panier">Panier ({nbArticles})</a>
      </nav>
    </header>
  );
};

export default Header;
