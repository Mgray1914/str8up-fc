export const PREDICTION_CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_PREDICTION_CONTRACT_ADDRESS || "0x192476dfc662780dF25Bd028bB715E73894Abfa3"
export const STR8_TOKEN_ADDRESS =  process.env.NEXT_PUBLIC_TOKEN_CONTRACT_ADDRESS || "0xB217899C06F48cE5508335099A57FCa681D6C51a"

export const RPC_URL= process.env.NEXT_PUBLIC_BASE_RPC_URL || "https://polygon-amoy.gateway.tenderly.co"
export const BASE_CHAIN_ID = Number(process.env.NEXT_PUBLIC_CHAIN_ID) || 8453

// Block explorer for promo transaction links. Defaults to BaseScan; the Arbitrum
// deployment sets https://arbiscan.io + "Arbiscan" (Sepolia: https://sepolia.arbiscan.io).
export const EXPLORER_URL = (process.env.NEXT_PUBLIC_EXPLORER_URL || "https://basescan.org").replace(/\/$/, "")
export const EXPLORER_NAME = process.env.NEXT_PUBLIC_EXPLORER_NAME || "BaseScan"
