import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { productAPI } from '../services/api';
import './Cart.css';

export default function Cart() {
  const { favorites, toggleFavorite } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const handleOpen = async () => {
    if (!open && favorites.length > 0) {
      setLoading(true);
      try {
        // Charger les détails des favoris
        const results = await Promise.all(
          favorites.map((id) => productAPI.getById(id).catch(() => null))
        );
        setProducts(results.filter((r) => r).map((r) => r.data?.data));
      } catch (e) {
        console.error('Error loading favorites:', e);
      } finally {
        setLoading(false);
      }
    }
    setOpen(!open);
  };

  return (
    <>
      <button
        className="cart-btn navbar-icon"
        onClick={handleOpen}
        title={`${favorites.length} favori${favorites.length !== 1 ? 's' : ''}`}
      >
        ❤️
        {favorites.length > 0 && <span className="cart-badge">{favorites.length}</span>}
      </button>

      {/* Panel favoris */}
      {open && (
        <div className="cart-panel">
          <div className="cart-header">
            <h3>❤️ Favoris ({favorites.length})</h3>
            <button className="cart-close" onClick={handleOpen}>✕</button>
          </div>

          <div className="cart-body">
            {favorites.length === 0 ? (
              <p className="cart-empty">Aucun favori pour le moment</p>
            ) : loading ? (
              <div className="cart-loading"><div className="spinner" /></div>
            ) : products.length === 0 ? (
              <p className="cart-empty">Favoris non disponibles</p>
            ) : (
              <div className="cart-list">
                {products.map((p) => (
                  <div className="cart-item" key={p._id}>
                    <div className="cart-item-name">
                      <strong>{p.name}</strong>
                      <small>{p.category}</small>
                    </div>
                    <div className="cart-item-price">
                      {new Intl.NumberFormat('fr-GN').format(p.price)} GNF
                    </div>
                    <button
                      className="cart-remove"
                      onClick={() => toggleFavorite(p._id)}
                      title="Retirer des favoris"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
