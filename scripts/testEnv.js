require("dotenv").config();
const { ethers } = require("ethers");

async function main() {
  console.log("🔍 Testing environment variables...");
  
  console.log("PRIVATE_KEY exists:", !!process.env.PRIVATE_KEY);
  console.log("PRIVATE_KEY length:", process.env.PRIVATE_KEY?.length || 0);
  
  if (process.env.PRIVATE_KEY) {
    try {
      const provider = new ethers.JsonRpcProvider("https://rpc.testnet.arc.network");
      const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
      
      console.log("✅ Private key is valid");
      console.log("📧 Wallet address:", wallet.address);
      
      const balance = await provider.getBalance(wallet.address);
      console.log("💰 Balance:", ethers.formatEther(balance), "USDC");
      
    } catch (error) {
      console.error("❌ Invalid private key:", error.message);
    }
  } else {
    console.log("❌ PRIVATE_KEY not found in .env file");
    console.log("💡 Make sure .env file exists in root directory");
    console.log("💡 Format: PRIVATE_KEY=0xYourPrivateKeyHere");
  }
}

main();
