import React, { useEffect, useState, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productAPI, reviewAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import MapComponent from '../components/MapComponent';
import { maskPhone, generateWhatsAppLink, generateSmsLink, generateCallLink } from '../utils/phone';
import './ProductDetail.css';

const formatPrice = (price) => new Intl.NumberFormat('fr-GN').format(price) + ' GNF';

// Composant étoiles interactif
function StarRating({ value, onChange, readonly = false }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="star-rating" aria-label="Note sur 5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className={`star-btn ${(hovered || value) >= star ? 'filled' : ''}`}
          onClick={() => !readonly && onChange && onChange(star)}
          onMouseEnter={() => !readonly && setHovered(star)}
          onMouseLeave={() => !readonly && setHovered(0)}
          disabled={readonly}
          aria-label={`${star} étoile${star > 1 ? 's' : ''}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

// Composant affichage étoiles readonly
function StarDisplay({ value, count }) {
  const rounded = Math.round(value);
  return (
    <span className="star-display">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={s <= rounded ? 'star filled' : 'star'}>★</span>
      ))}
      <span className="star-value">{value?.toFixed(1)}</span>
      {count !== undefined && <span className="star-count">({count})</span>}
    </span>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLang();
  const { isFavorite, toggleFavorite } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Reviews state
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [userComment, setUserComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewMsg, setReviewMsg] = useState({ type: '', text: '' });

  const fetchProduct = useCallback(async () => {
    try {
      const { data } = await productAPI.getById(id);
      setProduct(data.data);
    } catch {
      setError('Produit introuvable.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  const fetchReviews = useCallback(async () => {
    setReviewsLoading(true);
    try {
      const { data } = await reviewAPI.getByProduct(id);
      setReviews(data.data || []);
    } catch {
      // silently fail
    } finally {
      setReviewsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProduct();
    fetchReviews();
  }, [fetchProduct, fetchReviews]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (userRating === 0) {
      setReviewMsg({ type: 'error', text: 'Veuillez sélectionner une note.' });
      return;
    }
    setSubmittingReview(true);
    setReviewMsg({ type: '', text: '' });
    try {
      await reviewAPI.add(id, { rating: userRating, comment: userComment });
      setReviewMsg({ type: 'success', text: t('ratingSuccess') });
      setUserRating(0);
      setUserComment('');
      // Recharger reviews et infos vendeur
      fetchReviews();
      fetchProduct();
    } catch (err) {
      const msg = err.response?.data?.message || 'Une erreur est survenue.';
      setReviewMsg({ type: 'error', text: msg });
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading)
    return (
      <div className="detail-loading page">
        <div className="loading-spinner-lg"></div>
        <p>Chargement...</p>
      </div>
    );

  if (error || !product)
    return (
      <div className="detail-error page container">
        <span>😕</span>
        <h2>{error || 'Produit introuvable'}</h2>
        <button className="btn btn-outline" onClick={() => navigate('/marketplace')}>
          {t('backToMarket')}
        </button>
      </div>
    );

  const {
    name, category, description, quantity, unit, price,
    localisation, images, producteur, isAvailable, createdAt, harvestDate,
  } = product;

  // L'utilisateur connecté est-il le propriétaire ?
  const isOwner = user && producteur && user._id === producteur._id;
  // L'utilisateur peut noter s'il est connecté, acheteur (ou producteur différent), pas propriétaire
  const canRate = user && !isOwner;

  return (
    <div className="detail-page page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/marketplace">{t('backToMarket')}</Link>
          <span>/</span>
          <span>{name}</span>
        </div>

        <div className="detail-grid">
          {/* Left: Image */}
          <div className="detail-image-section">
            <div className="detail-main-img">
              {images && images.length > 0 ? (
                <img src={images[0]} alt={name} />
              ) : (
                <div className="detail-img-placeholder">
                  <span>
                    {category === 'Pomme de terre' ? '🥔'
                      : category === 'Oignon' ? '🧅'
                      : category === 'Tomate' ? '🍅'
                      : category === 'Banane' ? '🍌'
                      : category === 'Arachide' ? '🥜'
                      : '🌾'}
                  </span>
                </div>
              )}
              {!isAvailable && <div className="detail-unavailable-badge">Indisponible</div>}
            </div>
          </div>

          {/* Right: Info */}
          <div className="detail-info-section">
            <div className="detail-category-badge">{category}</div>
            <div className="detail-header-row">
              <h1 className="detail-name">{name}</h1>
              <button
                className={`detail-favorite-btn ${isFavorite(product._id) ? 'favorited' : ''}`}
                onClick={() => toggleFavorite(product._id)}
                title={isFavorite(product._id) ? t('removeFromFavorites') : t('addToFavorites')}
              >
                {isFavorite(product._id) ? '❤️' : '🖤'}
              </button>
            </div>

            <div className="detail-price">{formatPrice(price)}</div>
            <p className="detail-price-note">{t('availableQty').replace('Quantité disponible', 'par')} {unit}</p>

            <div className="detail-specs">
              <div className="spec-item">
                <span className="spec-icon">📦</span>
                <div>
                  <span className="spec-label">{t('availableQty')}</span>
                  <span className="spec-value">{quantity} {unit}</span>
                </div>
              </div>
              <div className="spec-item">
                <span className="spec-icon">📍</span>
                <div>
                  <span className="spec-label">{t('localisation')}</span>
                  <span className="spec-value">{localisation}</span>
                </div>
              </div>
              {harvestDate && (
                <div className="spec-item">
                  <span className="spec-icon">📅</span>
                  <div>
                    <span className="spec-label">{t('harvestDate')}</span>
                    <span className="spec-value">{new Date(harvestDate).toLocaleDateString('fr-FR')}</span>
                  </div>
                </div>
              )}
              <div className="spec-item">
                <span className="spec-icon">🕐</span>
                <div>
                  <span className="spec-label">{t('publishedOn')}</span>
                  <span className="spec-value">{new Date(createdAt).toLocaleDateString('fr-FR')}</span>
                </div>
              </div>
            </div>

            {description && (
              <div className="detail-description">
                <h3>{t('description')}</h3>
                <p>{description}</p>
              </div>
            )}

            {/* Contact buttons */}
            {producteur && (
              <div className="detail-contact-section">
                <div className="detail-seller-card">
                  <div className="seller-avatar-lg">
                    {producteur.name?.[0]?.toUpperCase()}
                  </div>
                  <div className="seller-detail-info">
                    <span className="seller-detail-name">{producteur.name}</span>
                    <span className="seller-detail-loc">📍 {producteur.localisation || localisation}</span>
                    {producteur.rating > 0 ? (
                      <span className="seller-detail-rating">
                        <StarDisplay value={producteur.rating} count={producteur.reviewCount} />
                      </span>
                    ) : (
                      <span className="seller-no-rating">{t('noReviews')}</span>
                    )}
                  </div>
                </div>

                <div className="contact-buttons">
                  {producteur.phone ? (
                    <>
                      <div className="phone-masked-info">
                        <small>{t('phoneHidden')} — {maskPhone(producteur.phone)}</small>
                      </div>
                      <a
                        href={generateCallLink(producteur.phone)}
                        className="btn btn-primary contact-btn"
                        id="btn-call-producer"
                      >
                        {t('call')}
                      </a>
                      <a
                        href={generateWhatsAppLink(producteur.phone, `Bonjour ${producteur?.name}, je suis intéressé par votre offre : ${name} (${quantity} ${unit}) à ${formatPrice(price)} sur LabéMarché.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-amber contact-btn"
                        id="btn-whatsapp-producer"
                      >
                        {t('whatsapp')}
                      </a>
                      <a
                        href={generateSmsLink(producteur.phone, `Bonjour ${producteur?.name}, intéressé(e) par votre offre: ${name} (${quantity} ${unit}) à ${formatPrice(price)} sur LabéMarché.`)}
                        className="btn btn-secondary contact-btn"
                        id="btn-sms-producer"
                      >
                        {t('sms')}
                      </a>
                    </>
                  ) : (
                    <p className="no-phone">{t('noPhone')}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Section Géolocalisation ── */}
        {(product?.coordinates?.lat || product?.coordinates?.lng) && (
          <div className="geolocation-section">
            <h2>📍 {t('location')}</h2>
            <MapComponent
              lat={product.coordinates.lat}
              lng={product.coordinates.lng}
              productName={name}
              sellerName={producteur?.name}
              localisation={localisation}
            />
          </div>
        )}

        {/* ── Section Avis ── */}
        <div className="reviews-section">
          <h2 className="reviews-title">
            ⭐ {t('rateThisSeller')}
            {reviews.length > 0 && (
              <span className="reviews-count-badge">{reviews.length} {t('reviews')}</span>
            )}
          </h2>

          {/* Formulaire de notation */}
          {canRate ? (
            <div className="review-form-card">
              <form onSubmit={handleSubmitReview} className="review-form">
                <div className="review-form-top">
                  <label className="review-label">{t('yourRating')}</label>
                  <StarRating value={userRating} onChange={setUserRating} />
                  <span className="rating-hint">
                    {userRating === 0 ? '' : ['', '😞 Mauvais', '😐 Passable', '🙂 Correct', '😊 Bien', '🤩 Excellent !'][userRating]}
                  </span>
                </div>
                <textarea
                  className="review-textarea"
                  placeholder={t('commentPlaceholder')}
                  value={userComment}
                  onChange={(e) => setUserComment(e.target.value)}
                  rows={3}
                />
                {reviewMsg.text && (
                  <div className={`review-msg ${reviewMsg.type}`}>
                    {reviewMsg.type === 'success' ? '✅' : '⚠️'} {reviewMsg.text}
                  </div>
                )}
                <button
                  type="submit"
                  className="btn btn-primary review-submit-btn"
                  disabled={submittingReview || userRating === 0}
                  id="btn-submit-review"
                >
                  {submittingReview ? <span className="spinner" /> : t('submitRating')}
                </button>
              </form>
            </div>
          ) : !user ? (
            <div className="review-login-hint">
              <span>🔒</span>
              <p>{t('loginToRate')}</p>
              <Link to="/login" className="btn btn-outline">{t('login')}</Link>
            </div>
          ) : isOwner ? (
            <p className="review-owner-hint">💡 Vous ne pouvez pas noter votre propre produit.</p>
          ) : null}

          {/* Liste des avis */}
          <div className="reviews-list">
            {reviewsLoading ? (
              <div className="reviews-loading"><div className="loading-spinner"></div></div>
            ) : reviews.length === 0 ? (
              <p className="no-reviews-text">{t('noReviews')}</p>
            ) : (
              reviews.map((rv) => (
                <div className="review-item" key={rv._id}>
                  <div className="review-item-header">
                    <div className="review-avatar">{rv.reviewer?.name?.[0]?.toUpperCase()}</div>
                    <div>
                      <span className="review-author">{rv.reviewer?.name}</span>
                      <span className="review-date">
                        {new Date(rv.createdAt).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                    <StarDisplay value={rv.rating} />
                  </div>
                  {rv.comment && <p className="review-comment">{rv.comment}</p>}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
