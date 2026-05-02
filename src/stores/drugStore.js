import { writable } from 'svelte/store';
import { sampleDrugs, sampleInteractions } from '../data/sampleData.js';

function createDrugStore() {
  const { subscribe, set, update } = writable({
    drugs: sampleDrugs,
    interactions: sampleInteractions,
    loading: false,
    error: null
  });

  return {
    subscribe,
    loadDrugs: async () => {
      update(state => ({ ...state, loading: true }));
      try {
        const { DrugDatabase } = await import('../utils/database.js');
        const db = new DrugDatabase();
        const cachedDrugs = await db.getAllDrugs();
        if (cachedDrugs.length === 0) {
          await db.bulkInsertDrugs(sampleDrugs);
          await db.bulkInsertInteractions(sampleInteractions);
        }
        update(state => ({ ...state, loading: false }));
      } catch (error) {
        update(state => ({ ...state, loading: false, error: error.message }));
      }
    }
  };
}

export const drugStore = createDrugStore();
