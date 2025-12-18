'use client';

import { useAccount, useSwitchChain } from 'wagmi';
import Link from 'next/link';
import { SwapForm } from '@/components/swap/SwapForm';
import { useSwapStore } from '@/lib/store';
import { SUPPORTED_CHAINS, CHAIN_NAMES } from '@/lib/web3';

export default function SwapPage() {
  const { isConnected } = useAccount();
  const { switchChain } = useSwitchChain();
  const { selectedChain, setSelectedChain } = useSwapStore();

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-zinc-900">
      <header className="border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-white hover:text-zinc-300 transition">
            🏦 Worthy Swap
          </Link>
          <nav className="flex gap-6">
            <Link href="/swap" className="text-white font-semibold">
              Swap
            </Link>
            <Link href="/liquidity" className="text-zinc-400 hover:text-white transition">
              Liquidity
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Swap Form */}
          <div className="lg:col-span-1 flex justify-center">
            <SwapForm chainId={selectedChain} />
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
                    onClick={() => {
                      setSelectedChain(chain.id);
                      switchChain?.({ chainId: chain.id });
                    }}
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

            {/* How It Works */}
            <div className="bg-zinc-800 rounded-lg border border-zinc-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">How It Works</h3>
              <ol className="space-y-3 text-zinc-300">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    1
                  </span>
                  <span>Select the token you want to swap from</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    2
                  </span>
                  <span>Choose the token you want to receive</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    3
                  </span>
                  <span>Enter the amount and review the quote</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    4
                  </span>
                  <span>Approve the token and execute the swap</span>
                </li>
              </ol>
            </div>

            {/* Stats */}
            <div className="bg-zinc-800 rounded-lg border border-zinc-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Statistics</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-zinc-400 mb-1">Total Volume</div>
                  <div className="text-2xl font-bold text-white">$0</div>
                </div>
                <div>
                  <div className="text-sm text-zinc-400 mb-1">24h Volume</div>
                  <div className="text-2xl font-bold text-white">$0</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {!isConnected && (
          <div className="mt-8 bg-yellow-900/20 border border-yellow-700 rounded-lg p-6 text-center">
            <p className="text-yellow-200 font-semibold mb-2">Wallet Not Connected</p>
            <p className="text-yellow-200/80">
              Please connect your wallet to start swapping tokens
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
