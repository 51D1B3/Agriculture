const express = require('express');
const router = express.Router();
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getMyProducts,
} = require('../controllers/productController');
const { addReview, getReviews } = require('../controllers/reviewController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Routes publiques
router.get('/', getProducts);
router.get('/my/listings', protect, getMyProducts);  // AVANT /:id pour éviter le conflit
router.get('/:id', getProductById);
router.get('/:id/reviews', getReviews);

// Routes protégées
router.post('/', protect, authorize('producteur', 'admin'), createProduct);
router.put('/:id', protect, updateProduct);
router.delete('/:id', protect, deleteProduct);
router.post('/:id/reviews', protect, addReview);

module.exports = router;
