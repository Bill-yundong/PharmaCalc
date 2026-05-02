const DB_NAME = 'PharmaCalcDB';
const DB_VERSION = 1;
const STORE_DRUGS = 'drugs';
const STORE_INTERACTIONS = 'interactions';

export class DrugDatabase {
  constructor() {
    this.db = null;
  }

  async init() {
    if (this.db) return this.db;

    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;

        if (!db.objectStoreNames.contains(STORE_DRUGS)) {
          const drugStore = db.createObjectStore(STORE_DRUGS, { keyPath: 'id' });
          drugStore.createIndex('name', 'name', { unique: false });
          drugStore.createIndex('category', 'category', { unique: false });
        }

        if (!db.objectStoreNames.contains(STORE_INTERACTIONS)) {
          const interactionStore = db.createObjectStore(STORE_INTERACTIONS, { keyPath: 'id' });
          interactionStore.createIndex('drugPair', ['drugAId', 'drugBId'], { unique: true });
        }
      };
    });
  }

  async bulkInsertDrugs(drugs) {
    const db = await this.init();
    const tx = db.transaction(STORE_DRUGS, 'readwrite');
    const store = tx.objectStore(STORE_DRUGS);

    for (const drug of drugs) {
      store.put(drug);
    }

    return new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
  }

  async bulkInsertInteractions(interactions) {
    const db = await this.init();
    const tx = db.transaction(STORE_INTERACTIONS, 'readwrite');
    const store = tx.objectStore(STORE_INTERACTIONS);

    for (const interaction of interactions) {
      store.put(interaction);
    }

    return new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
  }

  async getAllDrugs() {
    const db = await this.init();
    const tx = db.transaction(STORE_DRUGS, 'readonly');
    const store = tx.objectStore(STORE_DRUGS);

    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async getInteraction(drugAId, drugBId) {
    const db = await this.init();
    const tx = db.transaction(STORE_INTERACTIONS, 'readonly');
    const store = tx.objectStore(STORE_INTERACTIONS);
    const index = store.index('drugPair');

    return new Promise((resolve, reject) => {
      const request = index.get([drugAId, drugBId]);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async getInteractionsForDrugs(drugIds) {
    const interactions = [];
    for (let i = 0; i < drugIds.length; i++) {
      for (let j = i + 1; j < drugIds.length; j++) {
        const interaction = await this.getInteraction(drugIds[i], drugIds[j]);
        if (interaction) {
          interactions.push(interaction);
        }
      }
    }
    return interactions;
  }

  async clearAll() {
    const db = await this.init();
    const tx = db.transaction([STORE_DRUGS, STORE_INTERACTIONS], 'readwrite');
    tx.objectStore(STORE_DRUGS).clear();
    tx.objectStore(STORE_INTERACTIONS).clear();

    return new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
  }
}
