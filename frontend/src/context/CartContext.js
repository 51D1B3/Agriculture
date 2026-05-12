import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

/**
 * CartContext: Gestion des favoris/panier et historique transactions
 * Stockage: localStorage pour persistance
 */
export const CartProvider = ({ children }) => {
  // Favoris: liste d'IDs produits
  const [favorites, setFavorites] = useState(() => {
    const stored = localStorage.getItem('favorites');
    return stored ? JSON.parse(stored) : [];
  });

  // Historique transactions: { id, productId, productName, producteur, quantity, price, date, type: 'bought'|'sold' }
  const [history, setHistory] = useState(() => {
    const stored = localStorage.getItem('transaction_history');
    return stored ? JSON.parse(stored) : [];
  });

  // Persister favorites
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Persister historique
  useEffect(() => {
    localStorage.setItem('transaction_history', JSON.stringify(history));
  }, [history]);

  // Toggle favori
  const toggleFavorite = (productId) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // Vérifier si produit est favori
  const isFavorite = (productId) => favorites.includes(productId);

  // Ajouter à l'historique
  const addToHistory = (transaction) => {
    const newTransaction = {
      id: `tx-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      ...transaction,
    };
    setHistory((prev) => [newTransaction, ...prev]);
  };

  // Récupérer historique (filtré par type optionnel)
  const getHistory = (type = null) => {
    if (!type) return history;
    return history.filter((tx) => tx.type === type);
  };

  // Effacer historique
  const clearHistory = () => {
    setHistory([]);
  };

  // Effacer un élément de l'historique
  const removeFromHistory = (txId) => {
    setHistory((prev) => prev.filter((tx) => tx.id !== txId));
  };

  return (
    <CartContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        history,
        addToHistory,
        getHistory,
        clearHistory,
        removeFromHistory,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart doit être utilisé dans CartProvider');
  return context;
};
