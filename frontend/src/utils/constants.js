import { defineChain } from 'viem';

export const archTestnet = defineChain({
  id: 5042002, // Chain ID yang benar
  name: 'Arc Testnet',
  nativeCurrency: { 
    name: 'USDC', 
    symbol: 'USDC', 
    decimals: 18 
  },
  rpcUrls: { 
    default: { http: ['https://rpc.testnet.arc.network'] } 
  },
  blockExplorers: {
    default: { 
      name: 'ArcScan', 
      url: 'https://testnet.arcscan.app' 
    },
  },
});

export const ZORG_MARKET_ADDRESS = "0x1EDCcAfb426B34edD1193D23D78Bd63721a7eF94";

export const ZORG_MARKET_ABI = [
  "function createToken(string name, string symbol, uint256 initialSupply) external payable returns (address)",
  "function buyToken(address tokenAddress, uint256 amount) external payable",
  "function getAllTokens() external view returns (tuple(address tokenAddress, address creator, uint256 totalSupply, uint256 liquidity, uint256 price, uint256 marketCap, bool isActive, uint256 createdAt, uint256 totalTrades)[])",
  "function listingFee() external view returns (uint256)",
  "event TokenListed(address indexed tokenAddress, address indexed creator, string name, string symbol, uint256 supply)",
];
