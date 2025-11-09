# ZORG Market - Arch Testnet

⚠️ **Warning:** This is an early testing version for **Arch Testnet**.  
It is **raw and experimental**, and **not ready for production use**.

ZORG Market is a decentralized token marketplace, including:
- ZORG ERC20 token smart contract
- Marketplace contract for trading
- Minimal frontend (React + Vite)
- Deployment & testing scripts

## Features (Testnet Only)
- Deploy ZORG token on Arch Testnet
- Basic marketplace operations
- Wallet integration for testing

## Installation


# Clone repository
```
git clone https://github.com/nheoshikuyanhemo/zorg-market.git
cd zorg-market
```
# Install dependencies
```
pnpm install
```

## Usage

### Configure `.env`
Create a `.env` file in root folder with:


```
nano .env
```
```
PRIVATE_KEY=<your_testnet_private_key>
RPC_URL=https://rpc-testnet.arcscan.app
```

### Run frontend (for testing)
```
pnpm run dev
```

### Deploy contracts (Arch Testnet)
```
npx hardhat run scripts/deploy.js --network archTestnet
```

### Scripts
- `scripts/checkBalance.js` → check wallet balance
- `scripts/testConnection.js` → test RPC connectivity
- `scripts/testEnv.js` → verify environment variables
- `scripts/deploy.js` → deploy smart contracts

## Notes
- **Do not use real funds** — only testnet tokens.
- This version is **experimental**, meant for early development & testing only.
- Smart contracts and frontend may change frequently.

## License
MIT


## creat by
0xEixa / ZORG
