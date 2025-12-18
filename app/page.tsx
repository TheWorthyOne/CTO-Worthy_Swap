'use client';

import { useConnect, useAccount } from 'wagmi';
import Link from 'next/link';

export default function Home() {
  const { connectors, connect } = useConnect();
  const { address, isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-zinc-900">
      <header className="border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">🏦 The Worthy Swap</h1>
          <div className="flex gap-4">
            {isConnected ? (
              <div className="flex gap-2 items-center">
                <span className="text-zinc-400 text-sm">
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </span>
                <button
                  onClick={() => disconnect()}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm transition"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                {connectors.map((connector) => (
                  <button
                    key={connector.uid}
                    onClick={() => connect({ connector })}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition"
                  >
                    Connect {connector.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl font-bold text-white mb-4">
              Swap and Provide Liquidity
            </h2>
            <p className="text-zinc-300 mb-6">
              Trade across multiple chains with optimal routing and best prices.
            </p>
            <div className="flex gap-4">
              <Link
                href="/swap"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
              >
                Start Swapping
              </Link>
              <Link
                href="/liquidity"
                className="px-6 py-3 bg-zinc-700 hover:bg-zinc-600 text-white rounded-lg font-semibold transition"
              >
                Provide Liquidity
              </Link>
            </div>
          </div>

          <div className="bg-zinc-800 rounded-lg p-8 border border-zinc-700">
            <h3 className="text-xl font-bold text-white mb-4">Features</h3>
            <ul className="space-y-3 text-zinc-300">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">✓</span>
                <span>Multi-chain support: Ethereum, Arbitrum, Optimism, Polygon, Base</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">✓</span>
                <span>Optimal routing using Uniswap V3 and aggregators</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">✓</span>
                <span>Slippage protection and MEV resistance</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">✓</span>
                <span>Add/Remove liquidity with price range management</span>
              </li>
            </ul>
          </div>
        </div>

        {!isConnected && (
          <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-6 text-center">
            <p className="text-yellow-200">
              Connect your wallet to start trading on Worthy Swap
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
