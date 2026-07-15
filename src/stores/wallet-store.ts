import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface WalletState {
  address: string | null;
  balances: Record<string, string>; // symbol -> balance string
  walletType: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
}

export interface WalletActions {
  connect: (walletType?: string) => Promise<void>;
  disconnect: () => void;
  fetchBalances: () => Promise<void>;
  setAddress: (address: string) => void;
  clearError: () => void;
}

export type WalletStore = WalletState & WalletActions;

export const useWalletStore = create<WalletStore>()(
  persist(
    (set, get) => ({
      // State
      address: null,
      balances: {},
      walletType: null,
      isConnected: false,
      isConnecting: false,
      error: null,

      // Actions
      connect: async (walletType?: string) => {
        set({ isConnecting: true, error: null });
        try {
          // Wallet connection logic will be implemented in Task 3
          // For now, stub a successful connection
          const mockAddress = "inj1...";
          set({
            address: mockAddress,
            walletType: walletType || "injective",
            isConnected: true,
            isConnecting: false,
          });
        } catch (err) {
          set({
            error: err instanceof Error ? err.message : "Failed to connect wallet",
            isConnecting: false,
          });
        }
      },

      disconnect: () => {
        set({
          address: null,
          balances: {},
          walletType: null,
          isConnected: false,
          error: null,
        });
      },

      fetchBalances: async () => {
        try {
          // Balance fetching logic will be implemented in Task 3
          set({
            balances: {
              INJ: "0",
              USDT: "0",
              USDC: "0",
            },
          });
        } catch (err) {
          console.error("Failed to fetch balances:", err);
        }
      },

      setAddress: (address: string) => {
        set({ address, isConnected: true });
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: "injectpay-wallet",
      partialize: (state) => ({
        address: state.address,
        walletType: state.walletType,
        isConnected: state.isConnected,
      }),
    }
  )
);