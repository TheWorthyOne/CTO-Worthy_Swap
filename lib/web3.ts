import { createConfig, http } from 'wagmi';
import {
  arbitrum,
  base,
  mainnet,
  optimism,
  polygon,
} from 'wagmi/chains';
import { injected } from 'wagmi/connectors';

export const config = createConfig({
  chains: [mainnet, arbitrum, optimism, polygon, base],
  connectors: [
    injected(),
  ],
  transports: {
    [mainnet.id]: http(process.env.NEXT_PUBLIC_MAINNET_RPC || 'https://eth.rpc.blxrbdn.com'),
    [arbitrum.id]: http(process.env.NEXT_PUBLIC_ARBITRUM_RPC || 'https://arb1.arbitrum.io/rpc'),
    [optimism.id]: http(process.env.NEXT_PUBLIC_OPTIMISM_RPC || 'https://mainnet.optimism.io'),
    [polygon.id]: http(process.env.NEXT_PUBLIC_POLYGON_RPC || 'https://polygon-rpc.com'),
    [base.id]: http(process.env.NEXT_PUBLIC_BASE_RPC || 'https://mainnet.base.org'),
  },
  ssr: true,
});

export const SUPPORTED_CHAINS = [mainnet, arbitrum, optimism, polygon, base];

export const CHAIN_IDS = {
  mainnet: mainnet.id,
  arbitrum: arbitrum.id,
  optimism: optimism.id,
  polygon: polygon.id,
  base: base.id,
} as const;

export const CHAIN_NAMES = {
  [mainnet.id]: 'Ethereum',
  [arbitrum.id]: 'Arbitrum',
  [optimism.id]: 'Optimism',
  [polygon.id]: 'Polygon',
  [base.id]: 'Base',
} as const;
