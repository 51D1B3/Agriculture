import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useLang } from '../context/LanguageContext';
import ProductCard from '../components/ProductCard';
import './MarketPlace.css';

export default function MarketplacePreview() {
  const navigate = useNavigate();
  const { t } = useLang();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    productAPI.getAll({ available: 'true' })
      .then(({ data }) => {
        setProducts((data.data || []).slice(0, 6));
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="marketplace-page">
      {/* Header */}
      <section className="marketplace-header">
        <div className="container">
          <h1 className="marketplace-title">🛒 {t('marketplaceTitle')}</h1>
          <p className="marketplace-subtitle">{t('marketplaceSubtitle')}</p>
          <div className="preview-info-banner">
            <p>👀 <strong>Aperçu des offres disponibles</strong> — Créez un compte pour accéder à toutes les fonctionnalités</p>
          </div>
        </div>
      </section>

      {/* Products Grid (Greyed Out) */}
      <section className="marketplace-content">
        <div className="container">
          {loading ? (
            <div className="products-loading">
              <div className="loading-spinner"></div>
              <p>{t('loading')}</p>
            </div>
          ) : products.length === 0 ? (
            <div className="no-products">
              <span>🌾</span>
              <h2>{t('noOffers')}</h2>
              <p>{t('noOffersHint')}</p>
            </div>
          ) : (
            <>
              <div className="products-count">
                {products.length} {t('availableOffers')}
              </div>
              <div className="products-grid preview-greyed">
                {products.map((product) => (
                  <div key={product._id} className="preview-card-wrapper" onClick={() => setShowModal(true)}>
                    <ProductCard
                      product={product}
                      isPreview={true}
                    />
                    <div className="preview-overlay">
                      <button className="btn btn-outline" disabled>
                        Créer un compte pour voir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Motivation Section */}
      <section className="preview-motivation">
        <div className="container">
          <div className="motivation-grid">
            <div className="motivation-card">
              <span className="motivation-icon">✨</span>
              <h3>Découvrez les meilleures offres</h3>
              <p>Parcourez les produits frais directement des producteurs de Labé, sans intermédiaires.</p>
            </div>
            <div className="motivation-card">
              <span className="motivation-icon">📱</span>
              <h3>Contactez directement</h3>
              <p>Appelez, envoyez un SMS ou un WhatsApp aux producteurs pour finaliser vos achats.</p>
            </div>
            <div className="motivation-card">
              <span className="motivation-icon">💚</span>
              <h3>Soutenez l'économie locale</h3>
              <p>Achetez local et aidez les agriculteurs de Labé à obtenir les meilleurs prix.</p>
            </div>
            <div className="motivation-card">
              <span className="motivation-icon">🔒</span>
              <h3>Sécurisé et gratuit</h3>
              <p>Zéro frais, zéro paiement en ligne - contactez directement les vendeurs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="preview-cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>🚀 Prêt à rejoindre le marché ?</h2>
            <p>Inscrivez-vous gratuitement et accédez à toutes les offres et fonctionnalités.</p>
            <div className="cta-buttons">
              <button
                className="btn btn-primary"
                onClick={() => navigate('/register?role=acheteur')}
              >
                🛍️ Je suis acheteur
              </button>
              <button
                className="btn btn-outline"
                onClick={() => navigate('/register?role=producteur')}
              >
                🌱 Je suis producteur
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Login Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            <h2>Créez un compte pour voir les détails</h2>
            <p>Accédez à toutes les offres et contactez directement les producteurs.</p>
            <div className="modal-actions">
              <button
                className="btn btn-primary"
                onClick={() => navigate('/register?role=acheteur')}
              >
                Créer un compte acheteur
              </button>
              <button
                className="btn btn-outline"
                onClick={() => navigate('/register?role=producteur')}
              >
                Créer un compte producteur
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
