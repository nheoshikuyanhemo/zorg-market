const { ethers } = require("hardhat");

async function main() {
  try {
    console.log("🔗 Connecting to Arch Testnet...");
    
    // Get signers
    const signers = await ethers.getSigners();
    if (signers.length === 0) {
      throw new Error("No accounts found. Check your private key in .env file");
    }
    
    const deployer = signers[0];
    console.log("💰 Checking balance for:", deployer.address);
    
    // Check balance (USDC)
    const balance = await ethers.provider.getBalance(deployer.address);
    console.log("✅ Balance:", ethers.formatEther(balance), "USDC");
    
    // Check network
    const network = await ethers.provider.getNetwork();
    console.log("🌐 Network chainId:", network.chainId.toString());
    
    // Check block number
    const blockNumber = await ethers.provider.getBlockNumber();
    console.log("📦 Current block:", blockNumber);
    
    if (balance === 0n) {
      console.log("\n⚠️  Balance is zero. Get testnet USDC from:");
      console.log("🔗 https://faucet.testnet.arc.network/");
      console.log("📧 Your address:", deployer.address);
    }
    
  } catch (error) {
    console.error("❌ Error:", error.message);
    console.log("\n🔧 Troubleshooting:");
    console.log("1. Check .env file has PRIVATE_KEY=your_private_key");
    console.log("2. Verify RPC URL: https://rpc.testnet.arc.network");
    console.log("3. Check internet connection");
    console.log("4. Make sure private key is correct and has 0x prefix");
  }
}

main();
