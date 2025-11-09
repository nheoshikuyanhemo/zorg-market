import React, { useState } from 'react';
import { ethers } from 'ethers';
import { useZORGMarket } from '../hooks/useZORGMarket';

export const CreateToken = () => {
  const [name, setName] = useState('');
  const [symbol, setSymbol] = useState('');
  const [supply, setSupply] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { contract } = useZORGMarket();

  const createToken = async (e) => {
    e.preventDefault();
    if (!contract || !name || !symbol || !supply) return;

    setLoading(true);
    try {
      const listingFee = ethers.parseEther("0.01");
      const tx = await contract.createToken(name, symbol, ethers.parseUnits(supply, 18), {
        value: listingFee
      });
      
      await tx.wait();
      alert('Token created successfully!');
      
      setName('');
      setSymbol('');
      setSupply('');
    } catch (error) {
      console.error('Error creating token:', error);
      alert('Error creating token: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-token">
      <h2>Create New Token</h2>
      <form onSubmit={createToken} className="token-form">
        <input
          type="text"
          placeholder="Token Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Symbol"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Total Supply"
          value={supply}
          onChange={(e) => setSupply(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Token (0.01 USDC)'}
        </button>
      </form>
    </div>
  );
};
