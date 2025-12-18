'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { useSwapStore } from '@/lib/store';
import { TokenSelector } from './TokenSelector';
import { QuotePanel } from './QuotePanel';

interface SwapFormProps {
  chainId: number;
}

export function SwapForm({ chainId }: SwapFormProps) {
  const { isConnected } = useAccount();
  const {
    inputToken,
    outputToken,
    inputAmount,
    outputAmount,
    slippage,
    setInputToken,
    setOutputToken,
    setInputAmount,
    swapTokens,
    resetSwap,
  } = useSwapStore();
  const [isLoading, setIsLoading] = useState(false);

  const handleSwap = async () => {
    if (!isConnected || !inputToken || !outputToken || !inputAmount) {
      return;
    }

    setIsLoading(true);
    try {
      // TODO: Implement actual swap logic
      await new Promise((resolve) => setTimeout(resolve, 1000));
      resetSwap();
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = isConnected && inputToken && outputToken && inputAmount && outputAmount;

  return (
    <div className="w-full max-w-md bg-zinc-800 rounded-lg border border-zinc-700 p-6 space-y-4">
      <h2 className="text-xl font-bold text-white mb-6">Swap Tokens</h2>

      {/* Input Token */}
      <div className="space-y-2">
        <label className="text-sm text-zinc-400">You sell</label>
        <div className="bg-zinc-700 rounded-lg p-4 space-y-3">
          <div>
            {inputToken ? (
              <button
                onClick={() => setInputToken(null)}
                className="flex items-center gap-2 px-3 py-2 bg-zinc-600 hover:bg-zinc-500 text-white rounded-lg transition"
              >
                <span>{inputToken.symbol}</span>
                <span className="text-zinc-400">✕</span>
              </button>
            ) : (
              <TokenSelector
                onSelect={setInputToken}
                chainId={chainId}
                excludeToken={outputToken}
              />
            )}
          </div>

          <input
            type="number"
            placeholder="0.0"
            value={inputAmount}
            onChange={(e) => setInputAmount(e.target.value)}
            className="w-full bg-transparent text-2xl font-semibold text-white placeholder-zinc-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Swap Button */}
      <div className="flex justify-center">
        <button
          onClick={swapTokens}
          className="p-2 bg-zinc-700 hover:bg-zinc-600 text-white rounded-lg transition transform hover:rotate-180 duration-300"
        >
          ⇅
        </button>
      </div>

      {/* Output Token */}
      <div className="space-y-2">
        <label className="text-sm text-zinc-400">You receive</label>
        <div className="bg-zinc-700 rounded-lg p-4 space-y-3">
          <div>
            {outputToken ? (
              <button
                onClick={() => setOutputToken(null)}
                className="flex items-center gap-2 px-3 py-2 bg-zinc-600 hover:bg-zinc-500 text-white rounded-lg transition"
              >
                <span>{outputToken.symbol}</span>
                <span className="text-zinc-400">✕</span>
              </button>
            ) : (
              <TokenSelector
                onSelect={setOutputToken}
                chainId={chainId}
                excludeToken={inputToken}
              />
            )}
          </div>

          <div className="text-2xl font-semibold text-white">
            {outputAmount || '0.0'}
          </div>
        </div>
      </div>

      {/* Quote Panel */}
      {inputToken && outputToken && (
        <QuotePanel
          inputToken={inputToken}
          outputToken={outputToken}
          inputAmount={inputAmount}
          chainId={chainId}
        />
      )}

      {/* Settings */}
      <div className="pt-4 border-t border-zinc-700">
        <div className="flex items-center justify-between text-sm">
          <span className="text-zinc-400">Slippage Tolerance</span>
          <div className="flex items-center gap-2">
            <span className="text-white font-semibold">{slippage}%</span>
          </div>
        </div>
      </div>

      {/* Swap Button */}
      <button
        onClick={handleSwap}
        disabled={!isFormValid || isLoading}
        className={`w-full py-3 rounded-lg font-semibold transition ${
          isFormValid && !isLoading
            ? 'bg-blue-600 hover:bg-blue-700 text-white'
            : 'bg-zinc-700 text-zinc-500 cursor-not-allowed'
        }`}
      >
        {!isConnected ? 'Connect Wallet' : isLoading ? 'Swapping...' : 'Swap'}
      </button>
    </div>
  );
}
