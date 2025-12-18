'use client';

import { Token } from '@uniswap/sdk-core';

interface QuotePanelProps {
  inputToken: Token;
  outputToken: Token;
}

export function QuotePanel({
  inputToken,
  outputToken,
}: QuotePanelProps) {
  // Mock quote data
  const mockPriceImpact = 0.05;
  const mockExecutionPrice = 1.0;
  const mockMinimumReceived = '0.95';

  return (
    <div className="bg-zinc-700 rounded-lg p-4 space-y-3">
      <div className="flex justify-between items-center">
        <span className="text-sm text-zinc-400">Price</span>
        <span className="text-sm text-white font-semibold">
          1 {inputToken.symbol} = {mockExecutionPrice} {outputToken.symbol}
        </span>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-sm text-zinc-400">Price Impact</span>
        <span
          className={`text-sm font-semibold ${
            mockPriceImpact > 5
              ? 'text-red-400'
              : mockPriceImpact > 1
                ? 'text-yellow-400'
                : 'text-green-400'
          }`}
        >
          {mockPriceImpact.toFixed(2)}%
        </span>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-sm text-zinc-400">Minimum Received</span>
        <span className="text-sm text-white font-semibold">
          {mockMinimumReceived} {outputToken.symbol}
        </span>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-sm text-zinc-400">Network Fee</span>
        <span className="text-sm text-white font-semibold">~0.005 ETH</span>
      </div>
    </div>
  );
}
