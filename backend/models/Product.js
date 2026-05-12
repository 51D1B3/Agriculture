const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Le nom du produit est requis'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'La catégorie est requise'],
      enum: [
        'Pomme de terre',
        'Oignon',
        'Tapio (Manioc)',
        'Maïs',
        'Haricots',
        'Tomate',
        'Aubergine',
        'Banane',
        'Arachide',
        'Autre',
      ],
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    quantity: {
      type: Number,
      required: [true, 'La quantité est requise'],
      min: [0, 'La quantité ne peut pas être négative'],
    },
    unit: {
      type: String,
      enum: ['kg', 'tonne', 'sac', 'panier', 'botte', 'litre', 'pièce'],
      default: 'kg',
    },
    price: {
      type: Number,
      required: [true, 'Le prix est requis'],
      min: [0, 'Le prix ne peut pas être négatif'],
    },
    priceUnit: {
      type: String,
      default: 'GNF', // Franc guinéen
    },
    localisation: {
      type: String,
      required: [true, 'La localisation est requise'],
      trim: true,
    },
    images: [
      {
        type: String,
      },
    ],
    producteur: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    harvestDate: {
      type: Date,
    },
    // Géolocalisation optionnelle
    coordinates: {
      lat: { type: Number },
      lng: { type: Number },
    },
  },
  { timestamps: true }
);

// Index pour la recherche
productSchema.index({ name: 'text', description: 'text', category: 'text' });
productSchema.index({ localisation: 1 });
productSchema.index({ category: 1 });
productSchema.index({ isAvailable: 1 });

module.exports = mongoose.model('Product', productSchema);
