import { Network } from "@injectivelabs/networks";
import {
  IndexerGrpcAccountApi,
  IndexerGrpcBankApi,
} from "@injectivelabs/sdk-ts";
import { WalletStrategy } from "@injectivelabs/wallet-ts";
import { Wallet } from "@injectivelabs/wallet-ts";

// Environment config
export const INJECTIVE_CONFIG = {
  network: (import.meta.env.VITE_INJECTIVE_NETWORK as Network) || Network.TestnetK8s,
  chainId: import.meta.env.VITE_INJECTIVE_CHAIN_ID || "injective-888",
  rpcEndpoint: import.meta.env.VITE_INJECTIVE_RPC || "https://k8s.testnet.lcd.injective.network",
  explorerUrl: import.meta.env.VITE_EXPLORER_URL || "https://testnet.explorer.injective.network",
};

export const SUPPORTED_TOKENS = [
  {
    symbol: "INJ",
    denom: "inj",
    decimals: 18,
    logo: "/tokens/inj.svg",
  },
  {
    symbol: "USDT",
    denom: "peggy0x...", // TODO: update with actual USDT denom
    decimals: 6,
    logo: "/tokens/usdt.svg",
  },
  {
    symbol: "USDC",
    denom: "peggy0x...", // TODO: update with actual USDC denom
    decimals: 6,
    logo: "/tokens/usdc.svg",
  },
] as const;

// Wallet Strategy instance
let walletStrategy: WalletStrategy | null = null;

export function getWalletStrategy(): WalletStrategy {
  if (!walletStrategy) {
    walletStrategy = new WalletStrategy({
      chainId: INJECTIVE_CONFIG.chainId,
      wallets: [Wallet.Injective, Wallet.Leap],
    });
  }
  return walletStrategy;
}

// Indexer API instances
let bankApi: IndexerGrpcBankApi | null = null;

export function getBankApi(): IndexerGrpcBankApi {
  if (!bankApi) {
    bankApi = new IndexerGrpcBankApi(INJECTIVE_CONFIG.rpcEndpoint);
  }
  return bankApi;
}

let accountApi: IndexerGrpcAccountApi | null = null;

export function getAccountApi(): IndexerGrpcAccountApi {
  if (!accountApi) {
    accountApi = new IndexerGrpcAccountApi(INJECTIVE_CONFIG.rpcEndpoint);
  }
  return accountApi;
}

// Helper to get explorer URL for a tx hash
export function getExplorerUrl(txHash: string): string {
  return `${INJECTIVE_CONFIG.explorerUrl}/transaction/${txHash}`;
}

// Helper to get account explorer URL
export function getAccountExplorerUrl(address: string): string {
  return `${INJECTIVE_CONFIG.explorerUrl}/account/${address}`;
}