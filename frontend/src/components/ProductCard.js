import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const CATEGORY_EMOJI = {
  'Pomme de terre': '🥔',
  'Oignon':         '🧅',
  'Tapio (Manioc)': '🌿',
  'Maïs':           '🌽',
  'Haricots':       '🫘',
  'Tomate':         '🍅',
  'Aubergine':      '🍆',
  'Banane':         '🍌',
  'Arachide':       '🥜',
  'Autre':          '🌾',
};

const formatPrice = (price) =>
  new Intl.NumberFormat('fr-GN').format(price) + ' GNF';

export default function ProductCard({ product }) {
  const {
    _id,
    name,
    category,
    quantity,
    unit,
    price,
    localisation,
    images,
    producteur,
    isAvailable,
    createdAt,
  } = product;

  const emoji = CATEGORY_EMOJI[category] || '🌾';
  const hasImage = images && images.length > 0;
  const daysAgo = Math.floor((Date.now() - new Date(createdAt)) / 86400000);

  return (
    <div className={`product-card ${!isAvailable ? 'unavailable' : ''}`}>
      {/* Image / Placeholder */}
      <div className="product-card-img">
        {hasImage ? (
          <img src={images[0]} alt={name} />
        ) : (
          <div className="product-card-placeholder">
            <span className="product-emoji">{emoji}</span>
          </div>
        )}
        <div className="product-card-category-badge">{category}</div>
        {!isAvailable && <div className="product-card-unavailable-overlay">Indisponible</div>}
      </div>

      {/* Content */}
      <div className="product-card-body">
        <h3 className="product-card-name">{name}</h3>

        <div className="product-card-meta">
          <span className="meta-item">📦 {quantity} {unit}</span>
          <span className="meta-item">📍 {localisation}</span>
        </div>

        <div className="product-card-price">{formatPrice(price)}</div>

        {/* Producteur info */}
        {producteur && (
          <div className="product-card-seller">
            <div className="seller-avatar">{producteur.name?.[0]?.toUpperCase()}</div>
            <div className="seller-info">
              <span className="seller-name">{producteur.name}</span>
              {producteur.rating > 0 && (
                <span className="seller-rating">⭐ {producteur.rating.toFixed(1)}</span>
              )}
            </div>
            <span className="product-date">
              {daysAgo === 0 ? "Aujourd'hui" : `Il y a ${daysAgo}j`}
            </span>
          </div>
        )}

        {/* Actions */}
        <div className="product-card-actions">
          <Link to={`/produit/${_id}`} className="btn btn-primary btn-sm">
            Voir l'offre →
          </Link>
          {producteur?.phone && (
            <a
              href={`tel:${producteur.phone}`}
              className="btn btn-outline btn-sm"
              title="Appeler le producteur"
            >
              📞
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
