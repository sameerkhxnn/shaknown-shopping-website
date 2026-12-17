import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistState {
  savedIds: string[];
  toggleSaved: (productId: string) => void;
  isSaved: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      savedIds: [],
      toggleSaved: (productId) => {
        set((state) => {
          const exists = state.savedIds.includes(productId);
          return {
            savedIds: exists
              ? state.savedIds.filter((id) => id !== productId)
              : [...state.savedIds, productId],
          };
        });
      },
      isSaved: (productId) => get().savedIds.includes(productId),
    }),
    {
      name: 'shaknown-wishlist',
    }
  )
);
