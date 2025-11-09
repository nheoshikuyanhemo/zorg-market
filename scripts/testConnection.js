const { ethers } = require("ethers");

async function main() {
  console.log("🧪 Testing basic connection to Arch Network...");
  
  try {
    // Test basic provider connection
    const provider = new ethers.JsonRpcProvider("https://rpc.testnet.arc.network");
    
    const blockNumber = await provider.getBlockNumber();
    console.log("✅ RPC Connection successful! Block:", blockNumber);
    
    const network = await provider.getNetwork();
    console.log("✅ Network chainId:", network.chainId.toString());
    
    // Test if we have accounts from .env
    if (process.env.PRIVATE_KEY) {
      const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
      console.log("✅ Private key loaded. Address:", wallet.address);
      
      const balance = await provider.getBalance(wallet.address);
      console.log("💰 Balance:", ethers.formatEther(balance), "USDC");
    } else {
      console.log("❌ No PRIVATE_KEY found in .env file");
    }
    
  } catch (error) {
    console.error("❌ Connection failed:", error.message);
  }
}

main();
