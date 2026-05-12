/**
 * Service de cache offline utilisant IndexedDB et localStorage
 * Permet une utilisation hors-ligne basique
 */

const DB_NAME = 'LabeMarcheDB';
const DB_VERSION = 1;
const STORE_PRODUCTS = 'products';
const STORE_CACHE = 'cache';

let db = null;

/**
 * Initialise la base de données IndexedDB
 */
export const initOfflineDB = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const database = event.target.result;

      if (!database.objectStoreNames.contains(STORE_PRODUCTS)) {
        database.createObjectStore(STORE_PRODUCTS, { keyPath: '_id' });
      }

      if (!database.objectStoreNames.contains(STORE_CACHE)) {
        database.createObjectStore(STORE_CACHE, { keyPath: 'key' });
      }
    };
  });
};

/**
 * Sauvegarde les produits en cache
 */
export const cacheProducts = async (products) => {
  if (!db) await initOfflineDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_PRODUCTS], 'readwrite');
    const store = transaction.objectStore(STORE_PRODUCTS);

    products.forEach((p) => store.put(p));

    transaction.onerror = () => reject(transaction.error);
    transaction.oncomplete = () => resolve(products.length);
  });
};

/**
 * Récupère les produits mis en cache
 */
export const getCachedProducts = async () => {
  if (!db) await initOfflineDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_PRODUCTS], 'readonly');
    const store = transaction.objectStore(STORE_PRODUCTS);
    const request = store.getAll();

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
};

/**
 * Sauvegarde une donnée de cache générique
 */
export const setCacheData = async (key, data) => {
  if (!db) await initOfflineDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_CACHE], 'readwrite');
    const store = transaction.objectStore(STORE_CACHE);

    store.put({ key, data, timestamp: Date.now() });

    transaction.onerror = () => reject(transaction.error);
    transaction.oncomplete = () => resolve(data);
  });
};

/**
 * Récupère une donnée de cache générique
 */
export const getCacheData = async (key) => {
  if (!db) await initOfflineDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_CACHE], 'readonly');
    const store = transaction.objectStore(STORE_CACHE);
    const request = store.get(key);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const result = request.result;
      resolve(result ? result.data : null);
    };
  });
};

/**
 * Efface le cache
 */
export const clearOfflineDB = async () => {
  if (!db) await initOfflineDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_PRODUCTS, STORE_CACHE], 'readwrite');

    transaction.objectStore(STORE_PRODUCTS).clear();
    transaction.objectStore(STORE_CACHE).clear();

    transaction.onerror = () => reject(transaction.error);
    transaction.oncomplete = () => resolve();
  });
};

/**
 * Détecte si l'appareil est en ligne
 */
export const isOnline = () => navigator.onLine;

/**
 * Ajoute un listener pour les changements de connexion
 */
export const onOnlineStatusChange = (callback) => {
  window.addEventListener('online', () => callback(true));
  window.addEventListener('offline', () => callback(false));
};

/**
 * Wrapper pour requête API avec fallback offline
 */
export const fetchWithOfflineFallback = async (apiCall, cacheKey, ttl = 3600000) => {
  try {
    if (!isOnline()) {
      // Mode offline: utiliser le cache
      const cached = await getCacheData(cacheKey);
      if (cached) return cached;
      throw new Error('Pas de connexion et pas de cache disponible');
    }

    // Mode online: faire l'appel API et mettre en cache
    const result = await apiCall();
    await setCacheData(cacheKey, result);
    return result;
  } catch (error) {
    // Fallback: essayer le cache
    const cached = await getCacheData(cacheKey);
    if (cached) return cached;
    throw error;
  }
};
