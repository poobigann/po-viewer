import { create } from 'zustand';
import { PurchaseOrder } from '@/types/po';

interface POStore {
  purchaseOrders: PurchaseOrder[];
  selectedPO: PurchaseOrder | null;
  knownIds: Set<string>;
  addPurchaseOrder: (po: PurchaseOrder, id: string) => void;
  selectPurchaseOrder: (po: PurchaseOrder | null) => void;
  clearPurchaseOrders: () => void;
  hasId: (id: string) => boolean;
}

export const usePOStore = create<POStore>((set, get) => ({
  purchaseOrders: [],
  selectedPO: null,
  knownIds: new Set(),
  addPurchaseOrder: (po, id) => {
    const state = get();
    if (state.knownIds.has(id)) return;
    
    const newPO = {
      ...po,
      id,
      received_at: new Date().toISOString(),
    };
    
    const newKnownIds = new Set(state.knownIds);
    newKnownIds.add(id);
    
    set({
      purchaseOrders: [newPO, ...state.purchaseOrders],
      selectedPO: state.selectedPO || newPO,
      knownIds: newKnownIds,
    });
  },
  selectPurchaseOrder: (po) => set({ selectedPO: po }),
  clearPurchaseOrders: () => set({ purchaseOrders: [], selectedPO: null, knownIds: new Set() }),
  hasId: (id) => get().knownIds.has(id),
}));
