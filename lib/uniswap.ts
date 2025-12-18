import { Token, CurrencyAmount } from '@uniswap/sdk-core';
import { FeeAmount } from '@uniswap/v3-sdk';

export interface SwapQuote {
  inputAmount: CurrencyAmount<Token>;
  outputAmount: CurrencyAmount<Token>;
  route: Route<Token, Token>;
  priceImpact: number;
  executionPrice: number;
}

export interface ApprovalConfig {
  tokenAddress: string;
  amount: bigint;
  spender: string;
}

export const DEFAULT_SLIPPAGE_TOLERANCE = 0.5; // 0.5%

export const calculatePriceImpact = (
  inputAmount: CurrencyAmount<Token>,
  outputAmount: CurrencyAmount<Token>,
  spotPrice: number
): number => {
  const inputPrice = parseFloat(inputAmount.toSignificant(6));
  const outputPrice = parseFloat(outputAmount.toSignificant(6));

  if (inputPrice === 0) return 0;

  const executionPrice = outputPrice / inputPrice;
  const priceImpact = ((spotPrice - executionPrice) / spotPrice) * 100;

  return Math.max(0, priceImpact);
};

export const getSlippageAmount = (
  outputAmount: CurrencyAmount<Token>,
  slippageTolerance: number
): CurrencyAmount<Token> => {
  const slippageMultiplier = 1 - slippageTolerance / 100;
  const rawAmount = Math.floor(Number(outputAmount.quotient) * slippageMultiplier);
  return CurrencyAmount.fromRawAmount(outputAmount.currency, rawAmount);
};

export const getDeadlineTimestamp = (minutes: number = 20): number => {
  return Math.floor(Date.now() / 1000) + minutes * 60;
};

export const UNIVERSAL_ROUTER_ADDRESS: Record<number, string> = {
  1: '0xEf1c6E67703c7BD7107eed8303Fccf93D1e3BbEA',
  42161: '0xEf1c6E67703c7BD7107eed8303Fccf93D1e3BbEA',
  10: '0xEf1c6E67703c7BD7107eed8303Fccf93D1e3BbEA',
  137: '0xEf1c6E67703c7BD7107eed8303Fccf93D1e3BbEA',
  8453: '0xEf1c6E67703c7BD7107eed8303Fccf93D1e3BbEA',
};

export const UNISWAP_V3_ROUTER_ADDRESS: Record<number, string> = {
  1: '0xE592427A0AEce92De3Edee1F18E0157C05861564',
  42161: '0xE592427A0AEce92De3Edee1F18E0157C05861564',
  10: '0xE592427A0AEce92De3Edee1F18E0157C05861564',
  137: '0xE592427A0AEce92De3Edee1F18E0157C05861564',
  8453: '0xE592427A0AEce92De3Edee1F18E0157C05861564',
};

export const FEE_TIERS = [FeeAmount.LOW, FeeAmount.MEDIUM, FeeAmount.HIGH];

export const estimateGasForSwap = (): bigint => {
  const baseGas = BigInt(100000); // Base swap gas
  return baseGas;
};

export const formatPrice = (price: number, decimals: number = 6): string => {
  return price.toLocaleString('en-US', {
    maximumFractionDigits: decimals,
    minimumFractionDigits: 2,
  });
};

export const parsePrice = (priceString: string): number => {
  return parseFloat(priceString.replace(/,/g, ''));
};
