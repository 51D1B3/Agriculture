import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Login = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = await login(formData);
    if (result.success) {
      // Redirection selon le rôle
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      navigate(user.role === 'producteur' ? '/dashboard' : '/buyer-dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">🌾</div>
          <h1>Connexion</h1>
          <p>Bon retour sur LabéMarché 👋</p>
        </div>

        {error && <div className="auth-error">⚠️ {error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email" type="email" name="email"
              className="form-input"
              placeholder="exemple@email.com"
              value={formData.email} onChange={handleChange} required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Mot de passe</label>
            <input
              id="password" type="password" name="password"
              className="form-input"
              placeholder="••••••••"
              value={formData.password} onChange={handleChange} required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary auth-submit-btn"
            disabled={loading}
            id="btn-login-submit"
          >
            {loading ? <span className="spinner" /> : 'Se connecter →'}
          </button>
        </form>

        {/* Comptes démo */}
        <div className="demo-accounts">
          <p className="demo-label">🧪 Comptes de démonstration</p>
          <div className="demo-grid">
            <button
              className="demo-btn"
              onClick={() => setFormData({ email: 'mamadou@labe.gn', password: '123456' })}
            >
              🌱 Producteur
            </button>
            <button
              className="demo-btn"
              onClick={() => setFormData({ email: 'acheteur@labe.gn', password: '123456' })}
            >
              🛍️ Acheteur
            </button>
          </div>
        </div>

        <p className="auth-footer">
          Pas encore de compte ?{' '}
          <Link to="/register">S'inscrire gratuitement</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
