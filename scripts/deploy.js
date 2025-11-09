const { ethers } = require("hardhat");

async function main() {
  console.log("🚀 Starting deployment to Arch Testnet...");
  
  try {
    // Get deployer
    const [deployer] = await ethers.getSigners();
    console.log("👤 Deployer address:", deployer.address);
    
    // Check balance (USDC)
    const balance = await ethers.provider.getBalance(deployer.address);
    console.log("💰 Deployer balance:", ethers.formatEther(balance), "USDC");
    
    if (balance === 0n) {
      console.log("\n❌ Insufficient balance for deployment");
      console.log("💧 Get testnet USDC from: https://faucet.testnet.arc.network/");
      console.log("📧 Your address:", deployer.address);
      return;
    }
    
    console.log("\n📦 Deploying ZORGMarket contract...");
    
    // Deploy contract (tanpa estimate gas dulu)
    const ZORGMarket = await ethers.getContractFactory("ZORGMarket");
    console.log("⏳ Deploying...");
    
    const zorgMarket = await ZORGMarket.deploy();
    
    console.log("⏳ Waiting for deployment confirmation...");
    await zorgMarket.waitForDeployment();
    const marketAddress = await zorgMarket.getAddress();
    
    console.log("✅ ZORG Market deployed to:", marketAddress);
    console.log("📝 Tx hash:", zorgMarket.deploymentTransaction().hash);
    
    // Get contract info
    const listingFee = await zorgMarket.listingFee();
    console.log("🎯 Listing fee:", ethers.formatEther(listingFee), "USDC");
    
    // Save deployment info
    const fs = require("fs");
    const deploymentInfo = {
      contractAddress: marketAddress,
      deployer: deployer.address,
      network: "arch-testnet",
      chainId: 5042002,
      nativeCurrency: "USDC",
      listingFee: ethers.formatEther(listingFee) + " USDC",
      timestamp: new Date().toISOString()
    };
    
    fs.writeFileSync("deployment.json", JSON.stringify(deploymentInfo, null, 2));
    console.log("💾 Deployment info saved to deployment.json");
    
    console.log("\n🎉 Next steps:");
    console.log("1. Update ZORG_MARKET_ADDRESS in frontend/src/utils/constants.js");
    console.log("2. Run: cd frontend && npm run dev");
    console.log("3. Test the DApp at http://localhost:3000");
    
  } catch (error) {
    console.error("❌ Deployment failed:", error.message);
    console.log("🔧 Full error:", error);
  }
}

main();
