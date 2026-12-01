require("dotenv").config();
require("@nomicfoundation/hardhat-ethers");
require("@nomicfoundation/hardhat-chai-matchers");
require("@nomicfoundation/hardhat-verify");

const deployer = process.env.PROMO_DEPLOYER_KEY ? [process.env.PROMO_DEPLOYER_KEY] : [];

module.exports = {
  solidity: { version: "0.8.20", settings: { optimizer: { enabled: true, runs: 200 } } },
  networks: {
    hardhat: {},
    baseSepolia: {
      url: process.env.BASE_SEPOLIA_RPC || "https://sepolia.base.org",
      accounts: deployer,
      chainId: 84532,
    },
    base: {
      url: process.env.BASE_RPC || "https://mainnet.base.org",
      accounts: deployer,
      chainId: 8453,
    },
    // Arbitrum deployment (Arbitrum Mentorship Program build). Use a dedicated
    // deployer wallet for Arbitrum: don't reuse the Base EPL or NFL keys.
    arbitrumSepolia: {
      url: process.env.ARBITRUM_SEPOLIA_RPC || "https://sepolia-rollup.arbitrum.io/rpc",
      accounts: deployer,
      chainId: 421614,
    },
    arbitrum: {
      url: process.env.ARBITRUM_RPC || "https://arb1.arbitrum.io/rpc",
      accounts: deployer,
      chainId: 42161,
    },
  },
  // Contract verification (BaseScan / Arbiscan) via Etherscan's multichain API:
  // one ETHERSCAN_API_KEY from etherscan.io covers every network above.
  //   npx hardhat verify --network arbitrumSepolia <address> <contestEnd>
  etherscan: { apiKey: process.env.ETHERSCAN_API_KEY || "" },
  sourcify: { enabled: false },
};
