const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  // Contest end: one year from deploy time. The promo is effectively
  // open-ended — this can be changed anytime via setContestEnd(uint256),
  // so you never get stranded by a hardcoded deadline again.
  const ONE_YEAR = 365 * 24 * 60 * 60;
  const contestEnd = Math.floor(Date.now() / 1000) + ONE_YEAR;

  console.log("Deploying PromoCredit...");
  console.log("Deployer (becomes owner):", deployer.address);
  console.log("Network:", hre.network.name);
  console.log("contestEnd (unix):", contestEnd, "=>", new Date(contestEnd * 1000).toISOString());

  const PromoCredit = await hre.ethers.getContractFactory("PromoCredit");
  const promoCredit = await PromoCredit.deploy(contestEnd);
  await promoCredit.waitForDeployment();

  const address = await promoCredit.getAddress();
  const explorers = {
    8453: "https://basescan.org", 84532: "https://sepolia.basescan.org",
    42161: "https://arbiscan.io", 421614: "https://sepolia.arbiscan.io",
  };
  const { chainId } = await hre.ethers.provider.getNetwork();
  const explorer = explorers[Number(chainId)];
  console.log("\n✅ PromoCredit deployed to:", address);
  console.log("   Chain ID:", chainId.toString());
  console.log("   Owner:", deployer.address);
  if (explorer) console.log("   Explorer:", `${explorer}/address/${address}`);
  console.log("   Verify:", `npx hardhat verify --network ${hre.network.name} ${address} ${contestEnd}`);
  console.log("   Set this address as WC_CREDIT_ADDRESS in the backend .env.");

  // CI deploys (.github/workflows/deploy-promo-credit.yml) record the result in the repo.
  if (process.env.DEPLOY_OUTPUT) {
    const fs = require("fs");
    const path = require("path");
    const tx = promoCredit.deploymentTransaction();
    const record = {
      network: hre.network.name,
      chainId: Number(chainId),
      address,
      owner: deployer.address,
      contestEnd,
      txHash: tx ? tx.hash : null,
      explorer: explorer ? `${explorer}/address/${address}` : null,
      deployedAt: new Date().toISOString(),
    };
    fs.mkdirSync(path.dirname(process.env.DEPLOY_OUTPUT), { recursive: true });
    fs.writeFileSync(process.env.DEPLOY_OUTPUT, JSON.stringify(record, null, 2) + "\n");
    console.log("   Recorded in", process.env.DEPLOY_OUTPUT);
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
