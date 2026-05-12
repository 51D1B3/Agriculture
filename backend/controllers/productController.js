const Product = require('../models/Product');
const User = require('../models/User');

// @desc    Créer un produit
// @route   POST /api/products
// @access  Private (Producteur)
const createProduct = async (req, res) => {
  try {
    const {
      name,
      category,
      description,
      quantity,
      unit,
      price,
      localisation,
      images,
      harvestDate,
      coordinates,
    } = req.body;

    const product = await Product.create({
      name,
      category,
      description,
      quantity,
      unit,
      price,
      localisation,
      images: images || [],
      harvestDate,
      coordinates,
      producteur: req.user._id,
    });

    await product.populate('producteur', 'name phone localisation rating reviewCount');

    res.status(201).json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Lister tous les produits (avec filtres)
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  try {
    const { category, localisation, search, available } = req.query;

    let filter = {};

    // Filtre disponibilité (par défaut: disponibles uniquement)
    if (available !== 'false') {
      filter.isAvailable = true;
    }

    // Filtre catégorie
    if (category && category !== 'Tous') {
      filter.category = category;
    }

    // Filtre localisation
    if (localisation && localisation !== 'Toutes') {
      filter.localisation = { $regex: localisation, $options: 'i' };
    }

    // Recherche textuelle
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
      ];
    }

    const products = await Product.find(filter)
      .populate('producteur', 'name phone localisation rating reviewCount avatar')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: products.length, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Obtenir un produit par ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      'producteur',
      'name phone localisation rating reviewCount avatar createdAt'
    );

    if (!product) {
      return res.status(404).json({ success: false, message: 'Produit non trouvé' });
    }

    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Mettre à jour un produit
// @route   PUT /api/products/:id
// @access  Private (Owner)
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Produit non trouvé' });
    }

    // Vérifier que c'est le propriétaire
    if (product.producteur.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Non autorisé' });
    }

    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true, runValidators: true }
    ).populate('producteur', 'name phone localisation rating reviewCount');

    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Supprimer un produit
// @route   DELETE /api/products/:id
// @access  Private (Owner)
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Produit non trouvé' });
    }

    if (product.producteur.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Non autorisé' });
    }

    await product.deleteOne();
    res.json({ success: true, message: 'Produit supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Mes produits (producteur connecté)
// @route   GET /api/products/my
// @access  Private (Producteur)
const getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ producteur: req.user._id })
      .sort({ createdAt: -1 });

    res.json({ success: true, count: products.length, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getMyProducts,
};
