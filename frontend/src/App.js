import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import MarketPlace from './pages/MarketPlace';
import MarketplacePreview from './pages/MarketplacePreview';
import ProductDetail from './pages/ProductDetail';
import ProducteurDashboard from './pages/ProducteurDashboard';
import BuyerDashboard from './pages/BuyerDashboard';
import './App.css';

// Route protégée générique
const PrivateRoute = ({ children, role }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) {
    return <Navigate to={user.role === 'producteur' ? '/dashboard' : '/buyer-dashboard'} replace />;
  }
  return children;
};

function AppRoutes() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/marketplace" element={<MarketPlace />} />
          <Route path="/marketplace-preview" element={<MarketplacePreview />} />
          <Route path="/produit/:id" element={<ProductDetail />} />

          {/* Protected: Producteur only */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute role="producteur">
                <ProducteurDashboard />
              </PrivateRoute>
            }
          />

          {/* Protected: Buyer only */}
          <Route
            path="/buyer-dashboard"
            element={
              <PrivateRoute role="acheteur">
                <BuyerDashboard />
              </PrivateRoute>
            }
          />

          {/* Catch-all → accueil */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}


function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <CartProvider>
          <Router>
            <AppRoutes />
          </Router>
        </CartProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
