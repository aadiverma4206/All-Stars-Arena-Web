import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { SESSION_KEYS, zustandSafeSessionStorage } from '../utils/storage';

export const useSupportStore = create(
  persist(
    (set) => ({
      isChatOpen: false,
      isCallModalOpen: false,
      legalModal: {
        isOpen: false,
        activeTab: 'privacy', // 'privacy' | 'risk' | 'terms'
      },

      openChat: () => set({ isChatOpen: true }),
      closeChat: () => set({ isChatOpen: false }),
      toggleChat: () => set((state) => ({ isChatOpen: !state.isChatOpen })),

      openCallModal: () => set({ isCallModalOpen: true }),
      closeCallModal: () => set({ isCallModalOpen: false }),

      openLegalModal: (tab = 'privacy') =>
        set({
          legalModal: {
            isOpen: true,
            activeTab: tab,
          },
        }),
      closeLegalModal: () =>
        set((state) => ({
          legalModal: {
            ...state.legalModal,
            isOpen: false,
          },
        })),
      setLegalTab: (tab) =>
        set((state) => ({
          legalModal: {
            ...state.legalModal,
            activeTab: tab,
          },
        })),
    }),
    {
      name: SESSION_KEYS.SUPPORT_UI_STATE,
      version: 1,
      storage: createJSONStorage(() => zustandSafeSessionStorage),
      partialize: (state) => ({
        isChatOpen: state.isChatOpen,
        legalModal: state.legalModal,
      }),
    }
  )
);

export default useSupportStore;
