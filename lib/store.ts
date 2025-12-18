import { create } from 'zustand';
import { Token } from '@uniswap/sdk-core';

export interface SwapState {
  inputToken: Token | null;
  outputToken: Token | null;
  inputAmount: string;
  outputAmount: string;
  slippage: number;
  expertMode: boolean;
  selectedChain: number;

  setInputToken: (token: Token | null) => void;
  setOutputToken: (token: Token | null) => void;
  setInputAmount: (amount: string) => void;
  setOutputAmount: (amount: string) => void;
  setSlippage: (slippage: number) => void;
  setExpertMode: (enabled: boolean) => void;
  setSelectedChain: (chainId: number) => void;
  swapTokens: () => void;
  resetSwap: () => void;
}

export const useSwapStore = create<SwapState>((set) => {
  // Load settings from localStorage
  const loadSettings = () => {
    if (typeof window === 'undefined') {
      return { slippage: 0.5, expertMode: false, selectedChain: 1 };
    }

    try {
      const settings = JSON.parse(localStorage.getItem('swap-settings') || '{}');
      return {
        slippage: settings.slippage || 0.5,
        expertMode: settings.expertMode || false,
        selectedChain: settings.selectedChain || 1,
      };
    } catch {
      return { slippage: 0.5, expertMode: false, selectedChain: 1 };
    }
  };

  const initialSettings = loadSettings();

  return {
    inputToken: null,
    outputToken: null,
    inputAmount: '',
    outputAmount: '',
    slippage: initialSettings.slippage,
    expertMode: initialSettings.expertMode,
    selectedChain: initialSettings.selectedChain,

    setInputToken: (token) => set({ inputToken: token }),
    setOutputToken: (token) => set({ outputToken: token }),
    setInputAmount: (amount) => set({ inputAmount: amount }),
    setOutputAmount: (amount) => set({ outputAmount: amount }),
    setSlippage: (slippage) => {
      set({ slippage });
      if (typeof window !== 'undefined') {
        const settings = JSON.parse(localStorage.getItem('swap-settings') || '{}');
        localStorage.setItem('swap-settings', JSON.stringify({ ...settings, slippage }));
      }
    },
    setExpertMode: (expertMode) => {
      set({ expertMode });
      if (typeof window !== 'undefined') {
        const settings = JSON.parse(localStorage.getItem('swap-settings') || '{}');
        localStorage.setItem('swap-settings', JSON.stringify({ ...settings, expertMode }));
      }
    },
    setSelectedChain: (selectedChain) => {
      set({ selectedChain });
      if (typeof window !== 'undefined') {
        const settings = JSON.parse(localStorage.getItem('swap-settings') || '{}');
        localStorage.setItem('swap-settings', JSON.stringify({ ...settings, selectedChain }));
      }
    },
    swapTokens: () =>
      set((state) => ({
        inputToken: state.outputToken,
        outputToken: state.inputToken,
        inputAmount: state.outputAmount,
        outputAmount: state.inputAmount,
      })),
    resetSwap: () =>
      set({
        inputToken: null,
        outputToken: null,
        inputAmount: '',
        outputAmount: '',
      }),
  };
});

export interface LiquidityState {
  token0: Token | null;
  token1: Token | null;
  amount0: string;
  amount1: string;
  feeAmount: number;
  tickLower: number;
  tickUpper: number;
  selectedChain: number;

  setToken0: (token: Token | null) => void;
  setToken1: (token: Token | null) => void;
  setAmount0: (amount: string) => void;
  setAmount1: (amount: string) => void;
  setFeeAmount: (fee: number) => void;
  setTickRange: (lower: number, upper: number) => void;
  setSelectedChain: (chainId: number) => void;
  resetLiquidity: () => void;
}

export const useLiquidityStore = create<LiquidityState>((set) => {
  return {
    token0: null,
    token1: null,
    amount0: '',
    amount1: '',
    feeAmount: 3000,
    tickLower: -887272,
    tickUpper: 887272,
    selectedChain: 1,

    setToken0: (token) => set({ token0: token }),
    setToken1: (token) => set({ token1: token }),
    setAmount0: (amount) => set({ amount0: amount }),
    setAmount1: (amount) => set({ amount1: amount }),
    setFeeAmount: (feeAmount) => set({ feeAmount }),
    setTickRange: (tickLower, tickUpper) => set({ tickLower, tickUpper }),
    setSelectedChain: (selectedChain) => set({ selectedChain }),
    resetLiquidity: () =>
      set({
        token0: null,
        token1: null,
        amount0: '',
        amount1: '',
        feeAmount: 3000,
        tickLower: -887272,
        tickUpper: 887272,
      }),
  };
});
