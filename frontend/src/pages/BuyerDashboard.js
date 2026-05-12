import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import { Link } from 'react-router-dom';
import './ProducteurDashboard.css'; // Reusing base styles for consistency

export default function BuyerDashboard() {
  const { user } = useAuth();
  const { t } = useLang();

  return (
    <div className="dashboard-page page">
      <div className="container">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">
              <span>🛍️</span> Mon Espace Acheteur
            </h1>
            <p className="dashboard-subtitle">
              Bonjour, <strong>{user?.name}</strong> — gérez vos achats et favoris
            </p>
          </div>
          <Link to="/marketplace" className="btn btn-primary">
            🛒 Explorer le marché
          </Link>
        </div>

        <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {/* Recent Activity Card */}
          <div className="offer-form-card" style={{ marginBottom: 0 }}>
            <h2 className="form-title">📋 Activité Récente</h2>
            <div className="dash-empty" style={{ padding: '40px 20px' }}>
              <span>🚀</span>
              <h3>Bientôt disponible</h3>
              <p>Le suivi détaillé de vos commandes et échanges sera bientôt disponible ici.</p>
            </div>
          </div>

          {/* Quick Access Card */}
          <div className="offer-form-card" style={{ marginBottom: 0 }}>
            <h2 className="form-title">⚡ Accès Rapide</h2>
            <div className="my-products-list">
              <Link to="/marketplace" className="my-product-item">
                <div className="my-product-info">
                  <div className="my-product-name">Voir toutes les offres</div>
                  <div className="my-product-meta">Produits frais de la région</div>
                </div>
                <div className="my-product-actions">→</div>
              </Link>
              <div className="my-product-item" style={{ opacity: 0.7 }}>
                <div className="my-product-info">
                  <div className="my-product-name">Mes Favoris</div>
                  <div className="my-product-meta">Retrouvez vos produits préférés</div>
                </div>
                <div className="my-product-actions">Coming soon</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
