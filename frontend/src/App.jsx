import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { CreateToken } from './components/CreateToken';
import { useZORGMarket } from './hooks/useZORGMarket';
import './App.css';

function App() {
  const { account, isConnected, contract } = useZORGMarket();

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-title">
          <h1>🎯 ZORG Market</h1>
          <p>Create and trade tokens on Arc Network</p>
        </div>
        <ConnectButton 
          showBalance={false}
          accountStatus="address"
          chainStatus="icon"
        />
      </header>

      <main className="app-main">
        {!isConnected ? (
          <div className="connect-prompt">
            <div className="welcome-card">
              <h2>Welcome to ZORG Market</h2>
              <p>Connect your wallet to start creating and trading tokens</p>
              <div className="features">
                <div className="feature">
                  <span>🚀</span>
                  <h3>Instant Token Creation</h3>
                  <p>Create your own token in seconds</p>
                </div>
                <div className="feature">
                  <span>💹</span>
                  <h3>Automated Market</h3>
                  <p>Built-in bonding curve for trading</p>
                </div>
                <div className="feature">
                  <span>🔒</span>
                  <h3>Secure & Verified</h3>
                  <p>Smart contract verified on ArcScan</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="app-content">
            <CreateToken />
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>
          <strong>Contract Address:</strong>{' '}
          <a 
            href="https://testnet.arcscan.app/address/0x1EDCcAfb426B34edD1193D23D78Bd63721a7eF94" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            0x1EDC...7eF94
          </a>
          {' '}• Verified ✅
        </p>
      </footer>
    </div>
  );
}

export default App;
