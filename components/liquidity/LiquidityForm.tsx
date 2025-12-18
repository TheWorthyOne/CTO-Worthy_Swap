'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { useLiquidityStore } from '@/lib/store';
import { TokenSelector } from '../swap/TokenSelector';

interface LiquidityFormProps {
  chainId: number;
}

export function LiquidityForm({ chainId }: LiquidityFormProps) {
  const { isConnected } = useAccount();
  const {
    token0,
    token1,
    amount0,
    amount1,
    feeAmount,
    tickLower,
    tickUpper,
    setToken0,
    setToken1,
    setAmount0,
    setAmount1,
    setFeeAmount,
    setTickRange,
    resetLiquidity,
  } = useLiquidityStore();
  const [isLoading, setIsLoading] = useState(false);

  const handleAddLiquidity = async () => {
    if (!isConnected || !token0 || !token1 || !amount0 || !amount1) {
      return;
    }

    setIsLoading(true);
    try {
      // TODO: Implement actual add liquidity logic
      await new Promise((resolve) => setTimeout(resolve, 1000));
      resetLiquidity();
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = isConnected && token0 && token1 && amount0 && amount1;

  const feeTierOptions = [
    { value: 100, label: '0.01%' },
    { value: 500, label: '0.05%' },
    { value: 3000, label: '0.30%' },
    { value: 10000, label: '1.00%' },
  ];

  return (
    <div className="w-full max-w-md bg-zinc-800 rounded-lg border border-zinc-700 p-6 space-y-4">
      <h2 className="text-xl font-bold text-white mb-6">Add Liquidity</h2>

      {/* Token 0 */}
      <div className="space-y-2">
        <label className="text-sm text-zinc-400">First Token</label>
        <div className="bg-zinc-700 rounded-lg p-4 space-y-3">
          <div>
            {token0 ? (
              <button
                onClick={() => setToken0(null)}
                className="flex items-center gap-2 px-3 py-2 bg-zinc-600 hover:bg-zinc-500 text-white rounded-lg transition"
              >
                <span>{token0.symbol}</span>
                <span className="text-zinc-400">✕</span>
              </button>
            ) : (
              <TokenSelector
                onSelect={setToken0}
                chainId={chainId}
                excludeToken={token1}
              />
            )}
          </div>

          <input
            type="number"
            placeholder="0.0"
            value={amount0}
            onChange={(e) => setAmount0(e.target.value)}
            className="w-full bg-transparent text-2xl font-semibold text-white placeholder-zinc-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Token 1 */}
      <div className="space-y-2">
        <label className="text-sm text-zinc-400">Second Token</label>
        <div className="bg-zinc-700 rounded-lg p-4 space-y-3">
          <div>
            {token1 ? (
              <button
                onClick={() => setToken1(null)}
                className="flex items-center gap-2 px-3 py-2 bg-zinc-600 hover:bg-zinc-500 text-white rounded-lg transition"
              >
                <span>{token1.symbol}</span>
                <span className="text-zinc-400">✕</span>
              </button>
            ) : (
              <TokenSelector
                onSelect={setToken1}
                chainId={chainId}
                excludeToken={token0}
              />
            )}
          </div>

          <input
            type="number"
            placeholder="0.0"
            value={amount1}
            onChange={(e) => setAmount1(e.target.value)}
            className="w-full bg-transparent text-2xl font-semibold text-white placeholder-zinc-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Fee Tier */}
      <div className="space-y-2">
        <label className="text-sm text-zinc-400">Fee Tier</label>
        <select
          value={feeAmount}
          onChange={(e) => setFeeAmount(Number(e.target.value))}
          className="w-full px-4 py-2 bg-zinc-700 text-white rounded-lg border border-zinc-600 focus:outline-none focus:border-blue-500"
        >
          {feeTierOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div className="space-y-2">
        <label className="text-sm text-zinc-400">Price Range (Min Tick)</label>
        <input
          type="number"
          value={tickLower}
          onChange={(e) => setTickRange(Number(e.target.value), tickUpper)}
          className="w-full px-4 py-2 bg-zinc-700 text-white rounded-lg border border-zinc-600 focus:outline-none focus:border-blue-500"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm text-zinc-400">Price Range (Max Tick)</label>
        <input
          type="number"
          value={tickUpper}
          onChange={(e) => setTickRange(tickLower, Number(e.target.value))}
          className="w-full px-4 py-2 bg-zinc-700 text-white rounded-lg border border-zinc-600 focus:outline-none focus:border-blue-500"
        />
      </div>

      {/* Info Panel */}
      <div className="bg-zinc-700 rounded-lg p-4 space-y-2 text-sm">
        <div className="flex justify-between text-zinc-400">
          <span>Fee Earned (est.)</span>
          <span className="text-white font-semibold">~0.00 USD</span>
        </div>
        <div className="flex justify-between text-zinc-400">
          <span>LP Token Value</span>
          <span className="text-white font-semibold">~0.00 USD</span>
        </div>
      </div>

      {/* Add Liquidity Button */}
      <button
        onClick={handleAddLiquidity}
        disabled={!isFormValid || isLoading}
        className={`w-full py-3 rounded-lg font-semibold transition ${
          isFormValid && !isLoading
            ? 'bg-blue-600 hover:bg-blue-700 text-white'
            : 'bg-zinc-700 text-zinc-500 cursor-not-allowed'
        }`}
      >
        {!isConnected ? 'Connect Wallet' : isLoading ? 'Adding...' : 'Add Liquidity'}
      </button>

      {/* Remove Liquidity Button */}
      <button
        className="w-full py-3 rounded-lg font-semibold bg-red-600 hover:bg-red-700 text-white transition disabled:opacity-50"
        disabled={!isConnected}
      >
        Remove Liquidity
      </button>
    </div>
  );
}
