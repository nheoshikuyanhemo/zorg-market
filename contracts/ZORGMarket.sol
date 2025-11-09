// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "./ZORGToken.sol";

contract ZORGMarket is ReentrancyGuard, Ownable {
    struct TokenInfo {
        address tokenAddress;
        address creator;
        uint256 totalSupply;
        uint256 liquidity;
        uint256 price;
        uint256 marketCap;
        bool isActive;
        uint256 createdAt;
        uint256 totalTrades;
    }
    
    mapping(address => TokenInfo) public tokens;
    mapping(address => bool) public tokenExists;
    mapping(address => mapping(address => uint256)) public balances;
    
    address[] public allTokens;
    uint256 public listingFee = 0.01 ether;
    uint256 public platformFeePercent = 2; // 2%
    
    event TokenListed(
        address indexed tokenAddress,
        address indexed creator,
        string name,
        string symbol,
        uint256 supply
    );
    
    event TokenBought(
        address indexed tokenAddress,
        address indexed buyer,
        uint256 amount,
        uint256 cost
    );
    
    event TokenSold(
        address indexed tokenAddress,
        address indexed seller,
        uint256 amount,
        uint256 revenue
    );
    
    event LiquidityAdded(
        address indexed tokenAddress,
        address indexed provider,
        uint256 amount
    );

    // Constructor yang diperbaiki
    constructor() Ownable() {}

    function createToken(
        string memory name,
        string memory symbol,
        uint256 initialSupply
    ) external payable nonReentrant returns (address) {
        require(msg.value >= listingFee, "Insufficient listing fee");
        require(initialSupply > 0, "Supply must be positive");
        
        // Create new token
        ZORGToken newToken = new ZORGToken(name, symbol, initialSupply);
        address tokenAddress = address(newToken);
        
        // Transfer tokens to creator
        newToken.transfer(msg.sender, initialSupply);
        
        // Register token
        tokens[tokenAddress] = TokenInfo({
            tokenAddress: tokenAddress,
            creator: msg.sender,
            totalSupply: initialSupply,
            liquidity: 0,
            price: 0.001 ether, // Initial price
            marketCap: initialSupply * 0.001 ether,
            isActive: true,
            createdAt: block.timestamp,
            totalTrades: 0
        });
        
        tokenExists[tokenAddress] = true;
        allTokens.push(tokenAddress);
        
        emit TokenListed(tokenAddress, msg.sender, name, symbol, initialSupply);
        return tokenAddress;
    }

    function buyToken(
        address tokenAddress,
        uint256 amount
    ) external payable nonReentrant {
        require(tokenExists[tokenAddress], "Token not exists");
        require(amount > 0, "Amount must be positive");
        
        TokenInfo storage token = tokens[tokenAddress];
        uint256 cost = amount * token.price;
        require(msg.value >= cost, "Insufficient funds");
        
        // Transfer token to buyer
        ZORGToken(tokenAddress).transferFrom(token.creator, msg.sender, amount);
        
        // Update liquidity and price (simple bonding curve)
        token.liquidity += cost;
        token.price = (token.liquidity * 1e18) / token.totalSupply;
        token.totalTrades++;
        
        // Refund excess funds
        if (msg.value > cost) {
            payable(msg.sender).transfer(msg.value - cost);
        }
        
        emit TokenBought(tokenAddress, msg.sender, amount, cost);
    }

    function sellToken(
        address tokenAddress,
        uint256 amount
    ) external nonReentrant {
        require(tokenExists[tokenAddress], "Token not exists");
        require(amount > 0, "Amount must be positive");
        
        TokenInfo storage token = tokens[tokenAddress];
        uint256 revenue = amount * token.price;
        require(address(this).balance >= revenue, "Insufficient liquidity");
        
        // Transfer token from seller
        ZORGToken(tokenAddress).transferFrom(msg.sender, token.creator, amount);
        
        // Pay seller
        payable(msg.sender).transfer(revenue);
        
        // Update liquidity and price
        token.liquidity -= revenue;
        token.price = (token.liquidity * 1e18) / token.totalSupply;
        token.totalTrades++;
        
        emit TokenSold(tokenAddress, msg.sender, amount, revenue);
    }

    function getAllTokens() external view returns (TokenInfo[] memory) {
        TokenInfo[] memory tokenList = new TokenInfo[](allTokens.length);
        for (uint256 i = 0; i < allTokens.length; i++) {
            tokenList[i] = tokens[allTokens[i]];
        }
        return tokenList;
    }

    function withdrawFees() external onlyOwner {
        uint256 balance = address(this).balance;
        payable(owner()).transfer(balance);
    }

    function setListingFee(uint256 newFee) external onlyOwner {
        listingFee = newFee;
    }

    function setPlatformFee(uint256 newFee) external onlyOwner {
        platformFeePercent = newFee;
    }
}
