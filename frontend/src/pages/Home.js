import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { productAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import './Home.css';

const STATS = [
  { icon: '🌾', value: '500+', label: 'Producteurs' },
  { icon: '🛒', value: '2000+', label: 'Offres publiées' },
  { icon: '📍', value: '6', label: 'Sous-préfectures' },
  { icon: '💰', value: '30%', label: 'Revenus en plus' },
];

const HOW_IT_WORKS = [
  { step: '01', icon: '📝', title: 'Inscrivez-vous', desc: 'Créez votre compte producteur ou acheteur en 2 minutes.' },
  { step: '02', icon: '🌱', title: 'Publiez ou cherchez', desc: 'Producteurs: publiez vos récoltes. Acheteurs: parcourez les offres fraîches.' },
  { step: '03', icon: '📞', title: 'Contactez directement', desc: 'Appelez ou envoyez un WhatsApp au producteur pour finaliser la vente.' },
];

export default function Home() {
  const { user } = useAuth();
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    productAPI.getAll({ available: 'true' })
      .then(({ data }) => setFeaturedProducts((data.data || []).slice(0, 3)))
      .catch(() => { });
  }, []);

  return (
    <div className="home-page">
      {/* ── Hero ── */}
      <section className="hero-section">
        <div className="hero-bg-orbs">
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="orb orb-3"></div>
        </div>
        <div className="container hero-content">
          <div className="hero-badge animate-fadeUp">
            🏆 Hackathon Labé 2026 · Numérique & Développement Local
          </div>
          <h1 className="hero-title animate-fadeUp" style={{ animationDelay: '0.1s' }}>
            Le marché des <span className="hero-highlight">producteurs de Labé</span>, en ligne
          </h1>
          <p className="hero-subtitle animate-fadeUp" style={{ animationDelay: '0.2s' }}>
            Connectez-vous directement avec les agriculteurs de la région.
            Achetez frais, local, au juste prix — zéro intermédiaire.
          </p>
          <div className="hero-actions animate-fadeUp" style={{ animationDelay: '0.3s' }}>
            {user ? (
              <>
                <Link to="/marketplace" className="btn btn-primary hero-cta">
                  🛒 Explorer le marché
                </Link>
                {user.role === 'producteur' && (
                  <Link to="/dashboard" className="btn btn-outline hero-cta">
                    📦 Mon tableau de bord
                  </Link>
                )}
              </>
            ) : (
              <>
                <Link to="/marketplace" className="btn btn-primary hero-cta">
                  🛒 Voir les offres
                </Link>
                <Link to="/register" className="btn btn-outline hero-cta">
                  Créer un compte gratuit
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {STATS.map((s) => (
              <div className="stat-card" key={s.label}>
                <span className="stat-icon">{s.icon}</span>
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured products ── */}
      {featuredProducts.length > 0 && (
        <section className="featured-section">
          <div className="container">
            <div className="section-title-row">
              <h2 className="section-title">Offres récentes <span>🌿</span></h2>
              <Link to="/marketplace" className="btn btn-outline section-link">
                Tout voir →
              </Link>
            </div>
            <div className="featured-grid">
              {featuredProducts.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── How it works ── */}
      <section className="how-section">
        <div className="container">
          <h2 className="section-title center">Comment ça marche ? 🤝</h2>
          <p className="section-subtitle center">Simple, rapide et direct</p>
          <div className="how-grid">
            {HOW_IT_WORKS.map((h) => (
              <div className="how-card" key={h.step}>
                <div className="how-step-badge">{h.step}</div>
                <div className="how-icon">{h.icon}</div>
                <h3>{h.title}</h3>
                <p>{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      {!user && (
        <section className="cta-section">
          <div className="container">
            <div className="cta-card">
              <h2>Prêt à rejoindre le marché ?</h2>
              <p>Inscrivez-vous gratuitement et commencez à vendre ou acheter dès aujourd'hui.</p>
              <div className="cta-actions">
                <Link to="/register?role=producteur" className="btn btn-primary">
                  🌱 Je suis producteur
                </Link>
                <Link to="/register?role=acheteur" className="btn btn-amber">
                  🛍️ Je suis acheteur
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Footer ── */}
      <footer className="home-footer">
        <div className="container">
          <div className="footer-logo">🌾 LabéMarché</div>
          <p className="footer-desc">
            Connecter les producteurs de Labé aux acheteurs — pour un commerce local équitable.
          </p>
          <p className="footer-copy">© 2026 LabéMarché · Hackathon Numérique Labé</p>
        </div>
      </footer>
    </div>
  );
}
