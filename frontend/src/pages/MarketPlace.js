import React, { useState, useEffect, useCallback } from 'react';
import ProductCard from '../components/ProductCard';
import { productAPI } from '../services/api';
import './MarketPlace.css';

const CATEGORIES = [
  'Tous', 'Pomme de terre', 'Oignon', 'Tapio (Manioc)',
  'Maïs', 'Haricots', 'Tomate', 'Aubergine', 'Banane', 'Arachide', 'Autre',
];

const LOCALISATIONS = [
  'Toutes', 'Labé Centre', 'Pita', 'Koubia', 'Tougué', 'Mali', 'Lélouma',
];

export default function MarketPlace() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tous');
  const [localisation, setLocalisation] = useState('Toutes');
  const [searchInput, setSearchInput] = useState('');

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (category !== 'Tous') params.category = category;
      if (localisation !== 'Toutes') params.localisation = localisation;
      if (search) params.search = search;

      const { data } = await productAPI.getAll(params);
      setProducts(data.data || []);
    } catch (err) {
      setError('Impossible de charger les produits. Vérifiez votre connexion.');
    } finally {
      setLoading(false);
    }
  }, [category, localisation, search]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput);
  };

  const clearFilters = () => {
    setCategory('Tous');
    setLocalisation('Toutes');
    setSearch('');
    setSearchInput('');
  };

  const hasActiveFilters = category !== 'Tous' || localisation !== 'Toutes' || search;

  return (
    <div className="marketplace-page page">
      {/* Header */}
      <div className="marketplace-header">
        <div className="container">
          <div className="mkt-header-content">
            <div>
              <h1 className="mkt-title">
                <span className="mkt-title-icon">🛒</span>
                Marketplace de Labé
              </h1>
              <p className="mkt-subtitle">
                Achetez directement aux producteurs locaux — frais, local, au juste prix.
              </p>
            </div>
            <div className="mkt-stats">
              <div className="mkt-stat">
                <span className="mkt-stat-number">{products.length}</span>
                <span className="mkt-stat-label">offres disponibles</span>
              </div>
            </div>
          </div>

          {/* Search bar */}
          <form className="search-bar" onSubmit={handleSearch}>
            <input
              className="search-input"
              type="text"
              placeholder="Rechercher un produit... (ex: pomme de terre, oignon)"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button type="submit" className="btn btn-primary search-btn">
              🔍 Chercher
            </button>
          </form>
        </div>
      </div>

      <div className="container marketplace-body">
        {/* Sidebar Filters */}
        <aside className="filters-sidebar">
          <div className="filters-header">
            <h3>Filtres</h3>
            {hasActiveFilters && (
              <button className="btn btn-ghost filter-clear" onClick={clearFilters}>
                ✕ Réinitialiser
              </button>
            )}
          </div>

          <div className="filter-section">
            <h4 className="filter-label">Catégorie</h4>
            <div className="filter-list">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`filter-btn ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h4 className="filter-label">Localisation</h4>
            <div className="filter-list">
              {LOCALISATIONS.map((loc) => (
                <button
                  key={loc}
                  className={`filter-btn ${localisation === loc ? 'active' : ''}`}
                  onClick={() => setLocalisation(loc)}
                >
                  {loc !== 'Toutes' ? '📍 ' : ''}{loc}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Products grid */}
        <main className="products-area">
          {/* Active filters chips */}
          {hasActiveFilters && (
            <div className="active-filters">
              {category !== 'Tous' && (
                <span className="filter-chip">
                  {category} <button onClick={() => setCategory('Tous')}>✕</button>
                </span>
              )}
              {localisation !== 'Toutes' && (
                <span className="filter-chip">
                  📍 {localisation} <button onClick={() => setLocalisation('Toutes')}>✕</button>
                </span>
              )}
              {search && (
                <span className="filter-chip">
                  🔍 "{search}" <button onClick={() => { setSearch(''); setSearchInput(''); }}>✕</button>
                </span>
              )}
            </div>
          )}

          {loading ? (
            <div className="loading-state">
              <div className="loading-spinner"></div>
              <p>Chargement des offres...</p>
            </div>
          ) : error ? (
            <div className="error-state">
              <span>⚠️</span>
              <p>{error}</p>
              <button className="btn btn-outline" onClick={fetchProducts}>Réessayer</button>
            </div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">🌾</span>
              <h3>Aucune offre trouvée</h3>
              <p>Essayez de modifier vos filtres ou revenez plus tard.</p>
              {hasActiveFilters && (
                <button className="btn btn-outline" onClick={clearFilters}>Voir toutes les offres</button>
              )}
            </div>
          ) : (
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
