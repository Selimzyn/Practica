import { create } from 'zustand';

interface ProgressState {
  completedHalls: string[];
  currentHallId: string | null;
  certificates: string[];
  completeHall: (hallId: string) => void;
  setCurrentHall: (hallId: string | null) => void;
  isHallCompleted: (hallId: string) => boolean;
  getCompletedCount: () => number;
  addCertificate: (hallId: string) => void;
  hasCertificate: (hallId: string) => boolean;
  resetProgress: () => void;
}

export const useProgressStore = create<ProgressState>((set, get) => ({
  completedHalls: [],
  currentHallId: null,
  certificates: [],
  completeHall: (hallId) => {
    if (!get().completedHalls.includes(hallId)) {
      set((state) => ({ completedHalls: [...state.completedHalls, hallId] }));
    }
  },
  setCurrentHall: (hallId) => set({ currentHallId: hallId }),
  isHallCompleted: (hallId) => get().completedHalls.includes(hallId),
  getCompletedCount: () => get().completedHalls.length,
  addCertificate: (hallId) => {
    if (!get().certificates.includes(hallId)) {
      set((state) => ({ certificates: [...state.certificates, hallId] }));
    }
  },
  hasCertificate: (hallId) => get().certificates.includes(hallId),
  resetProgress: () => set({ completedHalls: [], currentHallId: null, certificates: [] }),
}));