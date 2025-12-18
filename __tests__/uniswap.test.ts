import { describe, it, expect } from 'vitest';
import {
  getDeadlineTimestamp,
  getSlippageAmount,
  formatPrice,
  parsePrice,
} from '@/lib/uniswap';
import { Token, CurrencyAmount } from '@uniswap/sdk-core';
import { mainnet } from 'wagmi/chains';

describe('Uniswap utilities', () => {
  const testToken = new Token(mainnet.id, '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', 6, 'USDC', 'USD Coin');

  describe('getDeadlineTimestamp', () => {
    it('should return future timestamp', () => {
      const now = Math.floor(Date.now() / 1000);
      const deadline = getDeadlineTimestamp(20);
      expect(deadline).toBeGreaterThan(now);
      expect(deadline).toBeLessThanOrEqual(now + 20 * 60 + 1);
    });

    it('should add 20 minutes by default', () => {
      const now = Math.floor(Date.now() / 1000);
      const deadline = getDeadlineTimestamp();
      const expectedDeadline = now + 20 * 60;
      expect(Math.abs(deadline - expectedDeadline)).toBeLessThanOrEqual(1);
    });
  });

  describe('getSlippageAmount', () => {
    it('should calculate slippage correctly', () => {
      const amount = CurrencyAmount.fromRawAmount(testToken, 1000000); // 1 USDC
      const slippageAmount = getSlippageAmount(amount, 0.5); // 0.5% slippage
      
      // 1 * (1 - 0.5/100) = 1 * 0.995 = 0.995
      const expected = Math.floor(1000000 * 0.995);
      expect(Number(slippageAmount.quotient)).toBe(expected);
    });

    it('should handle higher slippage', () => {
      const amount = CurrencyAmount.fromRawAmount(testToken, 1000000); // 1 USDC
      const slippageAmount = getSlippageAmount(amount, 5); // 5% slippage
      
      // 1 * (1 - 5/100) = 1 * 0.95 = 0.95
      const expected = Math.floor(1000000 * 0.95);
      expect(Number(slippageAmount.quotient)).toBe(expected);
    });
  });

  describe('formatPrice', () => {
    it('should format prices correctly', () => {
      const price = 1234.56789;
      const formatted = formatPrice(price, 2);
      expect(formatted).toContain('1,234.57');
    });

    it('should use default decimals', () => {
      const price = 123.456789;
      const formatted = formatPrice(price);
      expect(formatted).toContain('123.456789');
    });
  });

  describe('parsePrice', () => {
    it('should parse formatted prices', () => {
      const formatted = '1,234.56';
      const parsed = parsePrice(formatted);
      expect(parsed).toBe(1234.56);
    });

    it('should handle simple strings', () => {
      const formatted = '123.45';
      const parsed = parsePrice(formatted);
      expect(parsed).toBe(123.45);
    });
  });
});
