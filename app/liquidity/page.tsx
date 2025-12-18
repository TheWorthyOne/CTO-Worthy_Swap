'use client';

import { useAccount } from 'wagmi';
import Link from 'next/link';
import { LiquidityForm } from '@/components/liquidity/LiquidityForm';
import { useLiquidityStore } from '@/lib/store';
import { SUPPORTED_CHAINS, CHAIN_NAMES } from '@/lib/web3';

export default function LiquidityPage() {
  const { isConnected } = useAccount();
  const { selectedChain, setSelectedChain } = useLiquidityStore();

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-zinc-900">
      <header className="border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-white hover:text-zinc-300 transition">
            🏦 Worthy Swap
          </Link>
          <nav className="flex gap-6">
            <Link href="/swap" className="text-zinc-400 hover:text-white transition">
              Swap
            </Link>
            <Link href="/liquidity" className="text-white font-semibold">
              Liquidity
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Liquidity Form */}
          <div className="lg:col-span-1 flex justify-center">
            <LiquidityForm chainId={selectedChain} />
          </div>

          {/* Info Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Network Selection */}
            <div className="bg-zinc-800 rounded-lg border border-zinc-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Select Network</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {SUPPORTED_CHAINS.map((chain) => (
                  <button
                    key={chain.id}
                    onClick={() => setSelectedChain(chain.id)}
                    className={`px-4 py-3 rounded-lg font-semibold transition ${
                      selectedChain === chain.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-zinc-700 text-zinc-300 hover:bg-zinc-600'
                    }`}
                  >
                    {CHAIN_NAMES[chain.id as keyof typeof CHAIN_NAMES]}
                  </button>
                ))}
              </div>
            </div>

            {/* Liquidity Info */}
            <div className="bg-zinc-800 rounded-lg border border-zinc-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Provide Liquidity</h3>
              <p className="text-zinc-300 mb-4">
                Become a liquidity provider and earn fees from trades on your preferred pairs.
              </p>
              <ul className="space-y-2 text-zinc-300 text-sm">
                <li className="flex gap-2">
                  <span className="text-blue-400">•</span>
                  <span>Earn trading fees from your selected pool</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">•</span>
                  <span>Choose fee tier based on risk tolerance</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">•</span>
                  <span>For V3: Set custom price ranges to optimize returns</span>
                </li>
              </ul>
            </div>

            {/* Fee Tiers */}
            <div className="bg-zinc-800 rounded-lg border border-zinc-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Pool Fee Tiers</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-zinc-700 rounded-lg">
                  <div>
                    <div className="font-semibold text-white">0.01%</div>
                    <div className="text-xs text-zinc-400">Stable pairs only</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-zinc-300">Lowest fees</div>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 bg-zinc-700 rounded-lg">
                  <div>
                    <div className="font-semibold text-white">0.05%</div>
                    <div className="text-xs text-zinc-400">Stable pairs</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-zinc-300">Lower risk</div>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 bg-zinc-700 rounded-lg">
                  <div>
                    <div className="font-semibold text-white">0.30%</div>
                    <div className="text-xs text-zinc-400">Standard pairs</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-zinc-300">Common</div>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 bg-zinc-700 rounded-lg">
                  <div>
                    <div className="font-semibold text-white">1.00%</div>
                    <div className="text-xs text-zinc-400">Volatile pairs</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-zinc-300">Higher risk</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="bg-zinc-800 rounded-lg border border-zinc-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Your Positions</h3>
              <div className="text-center py-8 text-zinc-400">
                {isConnected ? 'No active positions' : 'Connect wallet to see positions'}
              </div>
            </div>
          </div>
        </div>

        {!isConnected && (
          <div className="mt-8 bg-yellow-900/20 border border-yellow-700 rounded-lg p-6 text-center">
            <p className="text-yellow-200 font-semibold mb-2">Wallet Not Connected</p>
            <p className="text-yellow-200/80">
              Please connect your wallet to provide liquidity
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
