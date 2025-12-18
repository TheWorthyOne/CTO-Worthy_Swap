import { Token } from '@uniswap/sdk-core';
import { mainnet, arbitrum, optimism, polygon, base } from 'wagmi/chains';

// Token addresses across chains
export const TOKEN_ADDRESSES = {
  USDC: {
    [mainnet.id]: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    [arbitrum.id]: '0xFF970A61A04b1cA14834A43f5dE4533eBDDB5F86',
    [optimism.id]: '0x7F5c764cBc14f9669B88837ca1490cCa17c31607',
    [polygon.id]: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
    [base.id]: '0x833589fCD6eDb6E08f4c7C32D4f71b1566469c3d',
  },
  USDT: {
    [mainnet.id]: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    [arbitrum.id]: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
    [optimism.id]: '0x94b008aA00579c1307B0EF2c499aD98a8ce58e58',
    [polygon.id]: '0xc2132D05D31c914a87C6611C10748AEb04B58e8F',
    [base.id]: '0xfde4C96c8593536E31F26A3d5f37CA3715723e8d',
  },
  DAI: {
    [mainnet.id]: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
    [arbitrum.id]: '0xDA10009CBD5D07dd0CeCc66161FC93D7c9000da1',
    [optimism.id]: '0xDA10009CBD5D07dd0CeCc66161FC93D7c9000da1',
    [polygon.id]: '0x8f3Cf7ad23Cd3CaDbD9735AFF958023D60d7eFF6',
    [base.id]: '0x50c5725c4f8abdff086482ad2220d4ee78d5ea4e',
  },
  WETH: {
    [mainnet.id]: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
    [arbitrum.id]: '0x82aF49447d8a07e3bd95bd0d56f313D432751f34',
    [optimism.id]: '0x4200000000000000000000000000000000000006',
    [polygon.id]: '0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619',
    [base.id]: '0x4200000000000000000000000000000000000006',
  },
  WBTC: {
    [mainnet.id]: '0x2260FAC5E5542a773Aa44fBCfeDd86B04aA08f4e',
    [arbitrum.id]: '0x2f2a2440d202c34c41353fa457ff0df6b8b6be5d',
    [optimism.id]: '0x68f180fcce6836688e9084f035309e29c9e6247b',
    [polygon.id]: '0x1bfd67037b42cf73acF2047067bd4303c8b25efb',
    [base.id]: '0x98b1e24e5caf48153e36760613e55df99dcf0b59',
  },
} as const;

export const TOKEN_DECIMALS: Record<string, number> = {
  USDC: 6,
  USDT: 6,
  DAI: 18,
  WETH: 18,
  WBTC: 8,
};

export const TOKEN_NAMES: Record<string, string> = {
  USDC: 'USD Coin',
  USDT: 'Tether USD',
  DAI: 'Dai Stablecoin',
  WETH: 'Wrapped Ether',
  WBTC: 'Wrapped Bitcoin',
};

function createToken(symbol: string, chainId: number): Token | null {
  const address = TOKEN_ADDRESSES[symbol as keyof typeof TOKEN_ADDRESSES]?.[chainId as keyof typeof TOKEN_ADDRESSES.USDC];
  if (!address) return null;
  
  const decimals = TOKEN_DECIMALS[symbol];
  const name = TOKEN_NAMES[symbol];
  
  return new Token(chainId, address, decimals, symbol, name);
}

export const POPULAR_TOKEN_SYMBOLS = ['WETH', 'USDC', 'USDT', 'DAI', 'WBTC'] as const;

export function getPopularTokens(chainId: number): Token[] {
  return POPULAR_TOKEN_SYMBOLS
    .map(symbol => createToken(symbol, chainId))
    .filter((token): token is Token => token !== null);
}

export function getTokenBySymbol(symbol: string, chainId: number): Token | null {
  return createToken(symbol, chainId);
}

export const formatTokenAmount = (amount: bigint, decimals: number): number => {
  return Number(amount) / Math.pow(10, decimals);
};

export const parseTokenAmount = (amount: string, decimals: number): bigint => {
  const [whole, fraction] = amount.split('.');
  const paddedFraction = (fraction || '').padEnd(decimals, '0').slice(0, decimals);
  const result = BigInt(whole || '0') * BigInt(Math.pow(10, decimals)) + BigInt(paddedFraction);
  return result;
};
