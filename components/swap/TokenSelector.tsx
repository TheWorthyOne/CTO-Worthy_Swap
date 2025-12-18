'use client';

import { useState } from 'react';
import { Token } from '@uniswap/sdk-core';
import { getPopularTokens } from '@/lib/tokens';

interface TokenSelectorProps {
  onSelect: (token: Token) => void;
  chainId: number;
  excludeToken?: Token | null;
}

export function TokenSelector({ onSelect, chainId, excludeToken }: TokenSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const popularTokens = getPopularTokens(chainId);

  const filteredTokens = popularTokens.filter(
    (token) => !excludeToken || token.address !== excludeToken.address
  );

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-left transition flex justify-between items-center"
      >
        <span>Select Token</span>
        <span className="text-zinc-400">▼</span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-zinc-800 border border-zinc-700 rounded-lg shadow-lg z-10">
          <div className="p-3 border-b border-zinc-700">
            <input
              type="text"
              placeholder="Search tokens..."
              className="w-full px-3 py-2 bg-zinc-700 text-white rounded border border-zinc-600 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="max-h-80 overflow-y-auto">
            {filteredTokens.length === 0 ? (
              <div className="p-4 text-zinc-400 text-center">No tokens found</div>
            ) : (
              filteredTokens.map((token) => (
                <button
                  key={token.address}
                  onClick={() => {
                    onSelect(token);
                    setIsOpen(false);
                  }}
                  className="w-full px-4 py-3 text-left hover:bg-zinc-700 transition text-white border-b border-zinc-700 last:border-b-0"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-semibold">{token.symbol}</div>
                      <div className="text-xs text-zinc-400">{token.name}</div>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
