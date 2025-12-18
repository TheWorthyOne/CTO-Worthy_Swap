import { describe, it, expect, beforeEach } from 'vitest';
import { useSwapStore, useLiquidityStore } from '@/lib/store';
import { Token } from '@uniswap/sdk-core';
import { mainnet } from 'wagmi/chains';

describe('Store utilities', () => {
  describe('useSwapStore', () => {
    beforeEach(() => {
      const store = useSwapStore.getState();
      store.resetSwap();
    });

    it('should initialize with null tokens', () => {
      const state = useSwapStore.getState();
      expect(state.inputToken).toBeNull();
      expect(state.outputToken).toBeNull();
    });

    it('should set input token', () => {
      const store = useSwapStore.getState();
      const token = new Token(mainnet.id, '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', 6, 'USDC', 'USD Coin');
      store.setInputToken(token);
      
      const state = useSwapStore.getState();
      expect(state.inputToken).toBe(token);
    });

    it('should set input and output amounts', () => {
      const store = useSwapStore.getState();
      store.setInputAmount('100');
      store.setOutputAmount('95');
      
      const state = useSwapStore.getState();
      expect(state.inputAmount).toBe('100');
      expect(state.outputAmount).toBe('95');
    });

    it('should swap tokens', () => {
      const store = useSwapStore.getState();
      const token1 = new Token(mainnet.id, '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', 6, 'USDC', 'USD Coin');
      const token2 = new Token(mainnet.id, '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2', 18, 'WETH', 'Wrapped Ether');
      
      store.setInputToken(token1);
      store.setOutputToken(token2);
      store.setInputAmount('100');
      store.setOutputAmount('0.05');
      
      store.swapTokens();
      
      const state = useSwapStore.getState();
      expect(state.inputToken).toBe(token2);
      expect(state.outputToken).toBe(token1);
      expect(state.inputAmount).toBe('0.05');
      expect(state.outputAmount).toBe('100');
    });

    it('should reset swap state', () => {
      const store = useSwapStore.getState();
      const token = new Token(mainnet.id, '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', 6, 'USDC', 'USD Coin');
      
      store.setInputToken(token);
      store.setInputAmount('100');
      store.resetSwap();
      
      const state = useSwapStore.getState();
      expect(state.inputToken).toBeNull();
      expect(state.outputToken).toBeNull();
      expect(state.inputAmount).toBe('');
      expect(state.outputAmount).toBe('');
    });

    it('should set slippage', () => {
      const store = useSwapStore.getState();
      store.setSlippage(1.0);
      
      const state = useSwapStore.getState();
      expect(state.slippage).toBe(1.0);
    });
  });

  describe('useLiquidityStore', () => {
    beforeEach(() => {
      const store = useLiquidityStore.getState();
      store.resetLiquidity();
    });

    it('should initialize with null tokens', () => {
      const state = useLiquidityStore.getState();
      expect(state.token0).toBeNull();
      expect(state.token1).toBeNull();
    });

    it('should set token amounts', () => {
      const store = useLiquidityStore.getState();
      store.setAmount0('100');
      store.setAmount1('200');
      
      const state = useLiquidityStore.getState();
      expect(state.amount0).toBe('100');
      expect(state.amount1).toBe('200');
    });

    it('should set fee amount', () => {
      const store = useLiquidityStore.getState();
      store.setFeeAmount(5000);
      
      const state = useLiquidityStore.getState();
      expect(state.feeAmount).toBe(5000);
    });

    it('should set tick range', () => {
      const store = useLiquidityStore.getState();
      store.setTickRange(-887272, 887272);
      
      const state = useLiquidityStore.getState();
      expect(state.tickLower).toBe(-887272);
      expect(state.tickUpper).toBe(887272);
    });

    it('should reset liquidity state', () => {
      const store = useLiquidityStore.getState();
      const token = new Token(mainnet.id, '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', 6, 'USDC', 'USD Coin');
      
      store.setToken0(token);
      store.setAmount0('100');
      store.resetLiquidity();
      
      const state = useLiquidityStore.getState();
      expect(state.token0).toBeNull();
      expect(state.token1).toBeNull();
      expect(state.amount0).toBe('');
      expect(state.amount1).toBe('');
    });
  });
});
