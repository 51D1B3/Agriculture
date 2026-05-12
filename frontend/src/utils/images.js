/**
 * Helpers pour upload et gestion des images
 */

/**
 * Convertit une image en base64 (pour stockage local)
 */
export const imageToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
};

/**
 * Valide une image (type et taille)
 */
export const validateImage = (file, maxSizeMB = 5) => {
  const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  const maxBytes = maxSizeMB * 1024 * 1024;

  if (!validTypes.includes(file.type)) {
    return { valid: false, error: 'Format accepté: JPEG, PNG, WebP, GIF' };
  }

  if (file.size > maxBytes) {
    return { valid: false, error: `Taille max: ${maxSizeMB}MB` };
  }

  return { valid: true };
};

/**
 * Compresse une image avec Canvas
 */
export const compressImage = (file, quality = 0.7, maxWidth = 1200) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (e) => {
      const img = new Image();
      img.src = e.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            resolve(blob);
          },
          'image/jpeg',
          quality
        );
      };
      img.onerror = () => reject(new Error('Erreur de chargement image'));
    };
    reader.onerror = () => reject(new Error('Erreur FileReader'));
  });
};

/**
 * Crée une vignette pour aperçu
 */
export const createThumbnail = (file, size = 150) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (e) => {
      const img = new Image();
      img.src = e.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = size;
        canvas.height = size;
        ctx.drawImage(img, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.6));
      };
    };
  });
};
