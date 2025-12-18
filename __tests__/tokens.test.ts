import { describe, it, expect } from 'vitest';
import { formatTokenAmount, parseTokenAmount, getTokenBySymbol } from '@/lib/tokens';
import { mainnet } from 'wagmi/chains';

describe('Token utilities', () => {
  describe('formatTokenAmount', () => {
    it('should format token amount correctly', () => {
      const amount = BigInt('1000000000000000000'); // 1 ETH (18 decimals)
      const result = formatTokenAmount(amount, 18);
      expect(result).toBe(1);
    });

    it('should handle 6 decimal tokens', () => {
      const amount = BigInt('1000000'); // 1 USDC (6 decimals)
      const result = formatTokenAmount(amount, 6);
      expect(result).toBe(1);
    });

    it('should handle fractional amounts', () => {
      const amount = BigInt('500000000000000000'); // 0.5 ETH
      const result = formatTokenAmount(amount, 18);
      expect(result).toBe(0.5);
    });
  });

  describe('parseTokenAmount', () => {
    it('should parse simple amounts', () => {
      const amount = '1';
      const result = parseTokenAmount(amount, 18);
      expect(result).toBe(BigInt('1000000000000000000'));
    });

    it('should parse decimal amounts', () => {
      const amount = '1.5';
      const result = parseTokenAmount(amount, 18);
      expect(result).toBe(BigInt('1500000000000000000'));
    });

    it('should handle 6 decimal tokens', () => {
      const amount = '1';
      const result = parseTokenAmount(amount, 6);
      expect(result).toBe(BigInt('1000000'));
    });

    it('should handle zero', () => {
      const amount = '0';
      const result = parseTokenAmount(amount, 18);
      expect(result).toBe(BigInt('0'));
    });
  });

  describe('getTokenBySymbol', () => {
    it('should return USDC token for mainnet', () => {
      const token = getTokenBySymbol('USDC', mainnet.id);
      expect(token).not.toBeNull();
      expect(token?.symbol).toBe('USDC');
      expect(token?.decimals).toBe(6);
    });

    it('should return WETH token for mainnet', () => {
      const token = getTokenBySymbol('WETH', mainnet.id);
      expect(token).not.toBeNull();
      expect(token?.symbol).toBe('WETH');
      expect(token?.decimals).toBe(18);
    });

    it('should return null for unknown token', () => {
      const token = getTokenBySymbol('UNKNOWN', mainnet.id);
      expect(token).toBeNull();
    });
  });
});
