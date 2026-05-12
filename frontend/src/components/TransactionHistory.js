import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './TransactionHistory.css';

export default function TransactionHistory() {
  const { history, getHistory, removeFromHistory, clearHistory } = useCart();
  const [filter, setFilter] = useState('all'); // 'all', 'bought', 'sold'
  const [open, setOpen] = useState(false);

  const filteredHistory = filter === 'all' ? history : getHistory(filter);

  const handleOpen = () => setOpen(!open);

  const handleClear = () => {
    if (window.confirm('Supprimer tout l\'historique ? Cette action est irréversible.')) {
      clearHistory();
    }
  };

  return (
    <>
      <button
        className="history-btn navbar-icon"
        onClick={handleOpen}
        title="Historique des transactions"
      >
        📋
        {history.length > 0 && <span className="history-badge">{history.length}</span>}
      </button>

      {/* Panel historique */}
      {open && (
        <div className="history-panel">
          <div className="history-header">
            <h3>📋 Historique ({filteredHistory.length})</h3>
            <button className="history-close" onClick={handleOpen}>✕</button>
          </div>

          <div className="history-filters">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              Tous
            </button>
            <button
              className={`filter-btn ${filter === 'bought' ? 'active' : ''}`}
              onClick={() => setFilter('bought')}
            >
              🛒 Achats
            </button>
            <button
              className={`filter-btn ${filter === 'sold' ? 'active' : ''}`}
              onClick={() => setFilter('sold')}
            >
              🌱 Ventes
            </button>
          </div>

          <div className="history-body">
            {filteredHistory.length === 0 ? (
              <p className="history-empty">
                {history.length === 0
                  ? 'Aucune transaction pour le moment'
                  : 'Aucune transaction dans cette catégorie'}
              </p>
            ) : (
              <div className="history-list">
                {filteredHistory.map((tx) => (
                  <div className="history-item" key={tx.id}>
                    <div className="history-item-badge">
                      {tx.type === 'bought' ? '🛒' : '🌱'}
                    </div>
                    <div className="history-item-content">
                      <strong>{tx.productName}</strong>
                      <small>
                        {tx.producteur} • {new Date(tx.timestamp).toLocaleDateString('fr-FR')}
                      </small>
                      <small className="history-qty">
                        {tx.quantity} • {new Intl.NumberFormat('fr-GN').format(tx.price)} GNF
                      </small>
                    </div>
                    <button
                      className="history-remove"
                      onClick={() => removeFromHistory(tx.id)}
                      title="Supprimer"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {history.length > 0 && (
            <div className="history-footer">
              <button className="btn btn-ghost clear-history-btn" onClick={handleClear}>
                🗑️ Effacer l'historique
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
