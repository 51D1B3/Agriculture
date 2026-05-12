const Review = require('../models/Review');
const Product = require('../models/Product');
const User = require('../models/User');

// @desc    Soumettre un avis sur un produit (et noter le vendeur)
// @route   POST /api/products/:id/reviews
// @access  Private (acheteur uniquement)
const addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const productId = req.params.id;

    // Vérifier que le produit existe
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Produit non trouvé' });
    }

    // Empêcher le producteur de noter son propre produit
    if (product.producteur.toString() === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'Vous ne pouvez pas noter votre propre produit' });
    }

    // Vérifier si l'avis existe déjà (upsert)
    const existing = await Review.findOne({ product: productId, reviewer: req.user._id });
    if (existing) {
      // Mise à jour de l'avis existant
      existing.rating = rating;
      existing.comment = comment || '';
      await existing.save();
    } else {
      // Nouvel avis
      await Review.create({
        product: productId,
        reviewer: req.user._id,
        rating,
        comment: comment || '',
      });
    }

    // Recalculer la note moyenne du vendeur (producteur du produit)
    const allReviewsForSeller = await Review.find({}).populate({
      path: 'product',
      match: { producteur: product.producteur },
      select: 'producteur',
    });

    const sellerReviews = allReviewsForSeller.filter((r) => r.product !== null);
    const avgRating =
      sellerReviews.length > 0
        ? sellerReviews.reduce((sum, r) => sum + r.rating, 0) / sellerReviews.length
        : 0;

    await User.findByIdAndUpdate(product.producteur, {
      rating: Math.round(avgRating * 10) / 10,
      reviewCount: sellerReviews.length,
    });

    res.status(200).json({ success: true, message: 'Avis enregistré avec succès' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Obtenir les avis d'un produit
// @route   GET /api/products/:id/reviews
// @access  Public
const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.id })
      .populate('reviewer', 'name localisation')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: reviews.length, data: reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { addReview, getReviews };
