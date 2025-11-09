import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { useAccount, useChainId, useSwitchChain } from 'wagmi';
import { ZORG_MARKET_ADDRESS, ZORG_MARKET_ABI, archTestnet } from '../utils/constants';

export const useZORGMarket = () => {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();
  const [contract, setContract] = useState(null);

  useEffect(() => {
    if (isConnected && address) {
      if (chainId !== archTestnet.id) {
        switchChain({ chainId: archTestnet.id });
        return;
      }

      const setupContract = async () => {
        try {
          const web3Provider = new ethers.BrowserProvider(window.ethereum);
          const signer = await web3Provider.getSigner();
          
          const marketContract = new ethers.Contract(
            ZORG_MARKET_ADDRESS,
            ZORG_MARKET_ABI,
            signer
          );
          setContract(marketContract);
        } catch (error) {
          console.error('Error setting up contract:', error);
        }
      };

      setupContract();
    } else {
      setContract(null);
    }
  }, [isConnected, address, chainId, switchChain]);

  return {
    account: address,
    isConnected,
    contract
  };
};
