import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const LOCALISATIONS = ['Labé Centre', 'Pita', 'Koubia', 'Tougué', 'Mali', 'Lélouma', 'Autre'];

const Register = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', passwordConfirm: '',
    role: 'acheteur', phone: '', localisation: 'Labé Centre',
  });
  const [error, setError] = useState('');

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (formData.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }
    if (formData.password !== formData.passwordConfirm) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }
    const result = await register(formData);
    if (result.success) {
      navigate(formData.role === 'producteur' ? '/dashboard' : '/buyer-dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card auth-card-wide">
        <div className="auth-header">
          <div className="auth-logo">🌾</div>
          <h1>Créer un compte</h1>
          <p>Rejoignez le marché numérique de Labé</p>
        </div>

        {/* Role selector */}
        <div className="role-selector">
          <button
            type="button"
            className={`role-btn ${formData.role === 'acheteur' ? 'active' : ''}`}
            onClick={() => setFormData({ ...formData, role: 'acheteur' })}
            id="role-acheteur"
          >
            <span className="role-icon">🛍️</span>
            <span className="role-label">Acheteur</span>
            <span className="role-desc">Grossiste, restaurateur ou particulier</span>
          </button>
          <button
            type="button"
            className={`role-btn ${formData.role === 'producteur' ? 'active' : ''}`}
            onClick={() => setFormData({ ...formData, role: 'producteur' })}
            id="role-producteur"
          >
            <span className="role-icon">🌱</span>
            <span className="role-label">Producteur</span>
            <span className="role-desc">Agriculteur de la région de Labé</span>
          </button>
        </div>

        {error && <div className="auth-error">⚠️ {error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="name">Nom complet</label>
            <input
              id="name" type="text" name="name" className="form-input"
              placeholder="Votre nom complet"
              value={formData.name} onChange={handleChange} required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email" type="email" name="email" className="form-input"
              placeholder="exemple@email.com"
              value={formData.email} onChange={handleChange} required
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="phone">Téléphone {formData.role === 'producteur' && <span className="required">*</span>}</label>
              <input
                id="phone" type="tel" name="phone" className="form-input"
                placeholder="Ex: 622 00 00 00"
                value={formData.phone} onChange={handleChange}
                required={formData.role === 'producteur'}
              />
            </div>
            <div className="form-group">
              <label htmlFor="localisation">Localisation</label>
              <select id="localisation" name="localisation" className="form-input"
                value={formData.localisation} onChange={handleChange}>
                {LOCALISATIONS.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Mot de passe</label>
            <input
              id="password" type="password" name="password" className="form-input"
              placeholder="Min. 6 caractères"
              value={formData.password} onChange={handleChange} required
            />
          </div>

          <div className="form-group">
            <label htmlFor="passwordConfirm">Confirmer le mot de passe</label>
            <input
              id="passwordConfirm" type="password" name="passwordConfirm" className="form-input"
              placeholder="Tapez votre mot de passe à nouveau"
              value={formData.passwordConfirm} onChange={handleChange} required
            />
          </div>

          <button type="submit" className="btn btn-primary auth-submit-btn" disabled={loading} id="btn-register-submit">
            {loading ? <span className="spinner" /> : `Créer mon compte ${formData.role === 'producteur' ? '🌱' : '🛍️'}`}
          </button>
        </form>

        <p className="auth-footer">
          Déjà un compte ?{' '}
          <Link to="/login">Se connecter</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
