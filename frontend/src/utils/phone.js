/**
 * Masque un numéro de téléphone pour la sécurité
 * Exemple: +224 622 111 222 → +224 622 ***  222
 */
export const maskPhone = (phone) => {
  if (!phone) return null;
  
  // Nettoyer le numéro (garder que les chiffres et +)
  const cleaned = phone.replace(/\D/g, '');
  
  // Si moins de 8 chiffres, retourner partiellement masqué
  if (cleaned.length < 8) {
    return '+***.  ***  ***';
  }
  
  // Format: afficher pays + 3 premiers chiffres + masqué + 3 derniers
  const country = '+' + cleaned.slice(0, 3); // +224
  const first = cleaned.slice(3, 6);         // 622
  const last = cleaned.slice(-3);            // 222
  
  return `${country} ${first} *** ${last}`;
};

/**
 * Génère un lien WhatsApp
 */
export const generateWhatsAppLink = (phone, message = '') => {
  if (!phone) return null;
  const cleaned = phone.replace(/\D/g, '');
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
};

/**
 * Génère un lien SMS
 */
export const generateSmsLink = (phone, message = '') => {
  if (!phone) return null;
  return `sms:${phone}?body=${encodeURIComponent(message)}`;
};

/**
 * Génère un lien téléphone
 */
export const generateCallLink = (phone) => {
  if (!phone) return null;
  return `tel:${phone}`;
};
