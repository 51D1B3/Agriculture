import React, { useState, useEffect } from 'react';
import { productAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { imageToBase64, validateImage, compressImage } from '../utils/images';
import { LABE_LOCATIONS_SIMPLE, getLocationCoords } from '../utils/geography';
import './ProducteurDashboard.css';

const CATEGORIES = [
  'Pomme de terre', 'Oignon', 'Tapio (Manioc)',
  'Maïs', 'Haricots', 'Tomate', 'Aubergine', 'Banane', 'Arachide', 'Autre',
];
const UNITS = ['kg', 'tonne', 'sac', 'panier', 'botte', 'litre', 'pièce'];
const LOCALISATIONS = LABE_LOCATIONS_SIMPLE;

const EMPTY_FORM = {
  name: '', category: 'Pomme de terre', description: '',
  quantity: '', unit: 'kg', price: '', localisation: 'Labé Centre',
  harvestDate: '', isAvailable: true, images: [],
  lat: 10.9227, lng: -9.5821,
};

export default function ProducteurDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [imageUploadLoading, setImageUploadLoading] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null); // { id, name }

  // Redirect non-producteurs
  useEffect(() => {
    if (user && user.role !== 'producteur') navigate('/marketplace');
    if (!user) navigate('/login');
  }, [user, navigate]);

  const fetchMyProducts = async () => {
    try {
      const { data } = await productAPI.getMine();
      setProducts(data.data || []);
    } catch {
      setErrorMsg('Impossible de charger vos produits.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMyProducts(); }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newData = { ...formData, [name]: type === 'checkbox' ? checked : value };
    
    // Auto-update GPS coords when location changes
    if (name === 'localisation') {
      const coords = getLocationCoords(value);
      if (coords) {
        newData.lat = coords.lat;
        newData.lng = coords.lng;
      }
    }
    
    setFormData(newData);
  };

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setImageUploadLoading(true);
    try {
      const uploadedImages = [];
      for (const file of files) {
        const validation = validateImage(file);
        if (!validation.valid) {
          setErrorMsg(`Erreur image ${file.name}: ${validation.error}`);
          continue;
        }

        // Compresser l'image
        const compressedBlob = await compressImage(file);
        const base64 = await imageToBase64(compressedBlob);
        uploadedImages.push(base64);
      }

      if (uploadedImages.length > 0) {
        setFormData((prev) => ({
          ...prev,
          images: [...(prev.images || []), ...uploadedImages],
        }));
        setSuccessMsg(`✅ ${uploadedImages.length} image(s) ajoutée(s)`);
        setTimeout(() => setSuccessMsg(''), 3000);
      }
    } catch (err) {
      setErrorMsg('Erreur lors de l\'upload: ' + err.message);
    } finally {
      setImageUploadLoading(false);
      e.target.value = ''; // Reset input
    }
  };

  const removeImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      if (editId) {
        await productAPI.update(editId, formData);
        setSuccessMsg('✅ Offre mise à jour avec succès !');
      } else {
        await productAPI.create(formData);
        setSuccessMsg('✅ Offre publiée avec succès !');
      }
      setFormData(EMPTY_FORM);
      setEditId(null);
      setShowForm(false);
      fetchMyProducts();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Une erreur est survenue.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      category: product.category,
      description: product.description || '',
      quantity: product.quantity,
      unit: product.unit,
      price: product.price,
      localisation: product.localisation,
      harvestDate: product.harvestDate ? product.harvestDate.slice(0, 10) : '',
      isAvailable: product.isAvailable,
    });
    setEditId(product._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    const product = products.find(p => p._id === id);
    if (!product) return;
    setDeleteConfirm({ id, name: product.name });
  };

  const confirmDelete = async () => {
    if (!deleteConfirm) return;
    try {
      await productAPI.remove(deleteConfirm.id);
      setSuccessMsg('🗑️ Offre supprimée.');
      setDeleteConfirm(null);
      fetchMyProducts();
    } catch {
      setErrorMsg('Impossible de supprimer cette offre.');
      setDeleteConfirm(null);
    }
  };

  const handleCancel = () => {
    setFormData(EMPTY_FORM);
    setEditId(null);
    setShowForm(false);
    setErrorMsg('');
  };

  const formatPrice = (p) => new Intl.NumberFormat('fr-GN').format(p) + ' GNF';

  return (
    <div className="dashboard-page page">
      <div className="container">

        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">
              <span>📦</span> Mon Tableau de Bord
            </h1>
            <p className="dashboard-subtitle">
              Bonjour, <strong>{user?.name}</strong> — gérez vos offres de produits
            </p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => { setShowForm(!showForm); setEditId(null); setFormData(EMPTY_FORM); }}
            id="btn-new-offer"
          >
            {showForm ? '✕ Annuler' : '+ Publier une offre'}
          </button>
        </div>

        {/* Feedback */}
        {successMsg && (
          <div className="dashboard-alert success animate-fadeIn">
            {successMsg}
            <button onClick={() => setSuccessMsg('')}>✕</button>
          </div>
        )}
        {errorMsg && (
          <div className="dashboard-alert error animate-fadeIn">
            ⚠️ {errorMsg}
            <button onClick={() => setErrorMsg('')}>✕</button>
          </div>
        )}

        {/* Form */}
        {showForm && (
          <div className="offer-form-card animate-fadeUp">
            <h2 className="form-title">
              {editId ? '✏️ Modifier l\'offre' : '🌱 Nouvelle offre'}
            </h2>
            <form className="offer-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Nom du produit *</label>
                  <input
                    id="name" name="name" type="text"
                    className="form-input" placeholder="Ex: Pommes de terre de Labé"
                    value={formData.name} onChange={handleChange} required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="category">Catégorie *</label>
                  <select id="category" name="category" className="form-input" value={formData.category} onChange={handleChange} required>
                    {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="description">Description (optionnel)</label>
                <textarea
                  id="description" name="description"
                  className="form-input" rows="2"
                  placeholder="Qualité, variété, conditions de culture..."
                  value={formData.description} onChange={handleChange}
                />
              </div>

              <div className="form-row three">
                <div className="form-group">
                  <label htmlFor="quantity">Quantité *</label>
                  <input
                    id="quantity" name="quantity" type="number" min="0"
                    className="form-input" placeholder="Ex: 500"
                    value={formData.quantity} onChange={handleChange} required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="unit">Unité *</label>
                  <select id="unit" name="unit" className="form-input" value={formData.unit} onChange={handleChange}>
                    {UNITS.map((u) => <option key={u}>{u}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="price">Prix (GNF) *</label>
                  <input
                    id="price" name="price" type="number" min="0"
                    className="form-input" placeholder="Ex: 15000"
                    value={formData.price} onChange={handleChange} required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="localisation">Localisation *</label>
                  <select id="localisation" name="localisation" className="form-input" value={formData.localisation} onChange={handleChange} required>
                    {LOCALISATIONS.map((l) => <option key={l}>{l}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="harvestDate">Date de récolte</label>
                  <input
                    id="harvestDate" name="harvestDate" type="date"
                    className="form-input"
                    value={formData.harvestDate} onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-check">
                <input
                  id="isAvailable" name="isAvailable" type="checkbox"
                  checked={formData.isAvailable} onChange={handleChange}
                />
                <label htmlFor="isAvailable">Produit disponible à la vente</label>
              </div>

              {/* Image Upload Section */}
              <div className="image-upload-section">
                <h3>📸 Photos du produit (optionnel)</h3>
                <div className="image-upload-box">
                  <label htmlFor="image-input" className="image-upload-label">
                    <div className="upload-icon">📷</div>
                    <div className="upload-text">
                      <strong>Cliquez ou glissez vos images ici</strong>
                      <small>JPG, PNG, WebP, GIF (max 5MB chacun)</small>
                    </div>
                  </label>
                  <input
                    id="image-input" type="file" multiple accept="image/*"
                    className="image-input-hidden"
                    onChange={handleImageUpload}
                    disabled={imageUploadLoading}
                  />
                </div>

                {/* Image Preview Grid */}
                {formData.images && formData.images.length > 0 && (
                  <div className="image-preview-grid">
                    <h4>Images uploadées ({formData.images.length})</h4>
                    <div className="preview-items">
                      {formData.images.map((img, idx) => (
                        <div key={idx} className="preview-item">
                          <img src={img} alt={`Preview ${idx}`} className="preview-img" />
                          <button
                            type="button"
                            className="preview-delete-btn"
                            onClick={() => removeImage(idx)}
                            title="Supprimer cette image"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-outline" onClick={handleCancel}>
                  Annuler
                </button>
                <button type="submit" className="btn btn-primary" disabled={submitting} id="btn-submit-offer">
                  {submitting ? <span className="spinner" /> : editId ? 'Mettre à jour' : '🚀 Publier l\'offre'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* My Products */}
        <div className="my-products-section">
          <div className="section-header">
            <h2>Mes Offres <span className="count-badge">{products.length}</span></h2>
          </div>

          {loading ? (
            <div className="dash-loading">
              <div className="loading-spinner-lg"></div>
            </div>
          ) : products.length === 0 ? (
            <div className="dash-empty">
              <span>🌱</span>
              <h3>Aucune offre publiée</h3>
              <p>Cliquez sur "Publier une offre" pour commencer.</p>
              <button className="btn btn-primary" onClick={() => setShowForm(true)}>
                + Publier ma première offre
              </button>
            </div>
          ) : (
            <div className="my-products-list">
              {products.map((product) => (
                <div className={`my-product-item ${!product.isAvailable ? 'unavail' : ''}`} key={product._id}>
                  <div className="my-product-info">
                    <div className="my-product-cat">{product.category}</div>
                    <h3 className="my-product-name">{product.name}</h3>
                    <div className="my-product-meta">
                      <span>📦 {product.quantity} {product.unit}</span>
                      <span>📍 {product.localisation}</span>
                      <span className={`avail-badge ${product.isAvailable ? 'avail' : 'unavail'}`}>
                        {product.isAvailable ? '✅ Disponible' : '🔴 Indisponible'}
                      </span>
                    </div>
                  </div>
                  <div className="my-product-price">{formatPrice(product.price)}</div>
                  <div className="my-product-actions">
                    <button className="btn btn-outline btn-sm" onClick={() => handleEdit(product)}>
                      ✏️ Modifier
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(product._id)}>
                      🗑️ Supprimer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Delete Confirmation Modal */}
        {deleteConfirm && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h3>🗑️ Supprimer cette offre ?</h3>
              <p>Êtes-vous sûr de vouloir supprimer <strong>"{deleteConfirm.name}"</strong> ? Cette action est définitive.</p>
              <div className="modal-actions">
                <button 
                  className="btn btn-outline" 
                  onClick={() => setDeleteConfirm(null)}
                >
                  Annuler
                </button>
                <button 
                  className="btn btn-danger" 
                  onClick={confirmDelete}
                >
                  Oui, supprimer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
