# Str8Up — Web App

The Next.js frontend and promo contracts for **Str8Up**, a peer-to-peer sports prediction platform on **Base** and **Arbitrum**. Users connect a wallet, browse matches, make picks against other fans, and track results, the leaderboard and their stock rewards.

Every settled match pays out in tokenized US stocks (Dinari dShares), split 60/40 between the winner and the loser. Stock rewards run on Dinari's sandbox during the free-to-play promo.

**Live:**
- Base mainnet: https://str8upfc.com
- Arbitrum Sepolia: https://arb.str8upfc.com/promo

## Features
- Wallet connect and silent wallet sign-in for promo actions
- Match boards with three-way picks (win/draw/loss), local kickoff times, matchweek tabs and club badges
- Take an open pick at its exact stake (equal-stake peer-to-peer matching)
- My Picks and Profile with Won/Lost/Matched/Returned badges, plus a leaderboard
- **The Vault:** tokenized-stock reward holdings, current value and reward history
- Promo-only build mode (`NEXT_PUBLIC_PROMO_ONLY=true`) for campaign sites, with OG/social metadata
- `PromoCredit` smart contract (Solidity + Hardhat, with tests): non-transferable promo credits, escrowed picks and on-chain settlement

## Stack
Next.js 15 · React 19 · Tailwind CSS · ethers v6 / web3.js · Solidity 0.8.20 · Hardhat · Base · Arbitrum

## Contracts (Base mainnet, chain ID 8453)
| Contract | Address |
|---|---|
| EPL PromoCredit | [`0x36D63FECc32b66d635d66DC1372959d476494E1F`](https://basescan.org/address/0x36D63FECc32b66d635d66DC1372959d476494E1F) |
| NFL Regular Season PromoCredit | [`0xBDA63488acBb14846056C71b20A8ed40747e47b7`](https://basescan.org/address/0xBDA63488acBb14846056C71b20A8ed40747e47b7) |

## Arbitrum
The same app and `PromoCredit` contract run on Arbitrum. The contract needed no changes; the chain is configuration:

| Network | Contract | Status |
|---|---|---|
| Arbitrum Sepolia (421614) | [`0x5cd4bE1E4ec96158bf161c2D589622A77B8d9d70`](https://sepolia.arbiscan.io/address/0x5cd4bE1E4ec96158bf161c2D589622A77B8d9d70) | Live at [arb.str8upfc.com](https://arb.str8upfc.com/promo), deployed Nov 22, 2026 |
| Arbitrum One (42161) | – | Planned |

- `wc-credits/hardhat.config.cjs` has `arbitrumSepolia` and `arbitrum` networks, with Arbiscan verification through `hardhat-verify`.
- Deploy with `npm run deploy:arbitrum-sepolia` (or `deploy:arbitrum`) in `wc-credits`. `.github/workflows/deploy-promo-credit.yml` runs the same deploy from CI: it runs the tests, checks the deployer's balance, deploys, and commits the result to [`wc-credits/deployments/`](wc-credits/deployments/arbitrumSepolia.json).
- The frontend's explorer links come from `NEXT_PUBLIC_EXPLORER_URL` / `NEXT_PUBLIC_EXPLORER_NAME` (see `.env.arbitrum.example`).
- The backend picks the chain from `PROMO_RPC_URL` and `PROMO_CHAIN_ID`, and refuses to start if the RPC or contract is on a different chain.

Stock rewards on the Arbitrum deployment are being set up with Dinari (dShares are live on Arbitrum); until then, picks, matching and settlement run on Arbitrum and rewards run on the Base deployment.

Users sign in with a Coinbase embedded wallet and only sign messages; the backend sends every transaction. So users never need to bridge funds or hold gas on either chain.

## Running locally
```bash
cp .env.epl.example .env.local   # fill in values; .env* files are gitignored
npm install
npm run dev
```

Contracts:
```bash
cd wc-credits
npm install
npx hardhat test
```

The API lives in the Str8Up backend repository, which is private because it holds the payout and wallet logic. Access is available on request.

## Built with
I developed Str8Up using AI-assisted development (Claude Code).

## History
Netset Software built the original v1 web app in 2025. Their commits are kept in this repository's history. From mid-2026 I took over development and built the NFL, World Cup and EPL promo flows, wallet sign-in sessions, The Vault, the leaderboard and the `PromoCredit` contract.

— Milton Gray Jr., founder
