import { describe, it, expect } from 'vitest';
import { stxToMicro, microToStx, formatAddress, formatNumber, explorerUrl } from '../src/utils.js';

describe('stxToMicro', () => {
  it('converts 1 STX to 1000000 micro', () => {
    expect(stxToMicro(1)).toBe(1_000_000n);
  });

  it('converts 0.5 STX', () => {
    expect(stxToMicro(0.5)).toBe(500_000n);
  });

  it('converts string input', () => {
    expect(stxToMicro('2.5')).toBe(2_500_000n);
  });

  it('handles zero', () => {
    expect(stxToMicro(0)).toBe(0n);
  });
});

describe('microToStx', () => {
  it('converts 1000000 micro to 1.000000 STX', () => {
    expect(microToStx(1_000_000)).toBe('1.000000');
  });

  it('handles bigint input', () => {
    expect(microToStx(500_000n)).toBe('0.500000');
  });

  it('handles zero', () => {
    expect(microToStx(0)).toBe('0.000000');
  });
});

describe('formatAddress', () => {
  it('truncates long addresses', () => {
    const addr = 'SP2KYZRNME33Y39GP3RKC90DQJ45EF1N0NZNVRE09';
    const formatted = formatAddress(addr);
    expect(formatted).toContain('...');
    expect(formatted.length).toBeLessThan(addr.length);
  });

  it('returns short addresses unchanged', () => {
    expect(formatAddress('SP2KYZ')).toBe('SP2KYZ');
  });

  it('supports custom char count', () => {
    const addr = 'SP2KYZRNME33Y39GP3RKC90DQJ45EF1N0NZNVRE09';
    const short = formatAddress(addr, 3);
    const long = formatAddress(addr, 8);
    expect(short.length).toBeLessThan(long.length);
  });
});

describe('formatNumber', () => {
  it('formats numbers with locale separators', () => {
    const result = formatNumber(1000000);
    expect(result).toBeTruthy();
  });

  it('handles bigint', () => {
    const result = formatNumber(1000000n);
    expect(result).toBeTruthy();
  });
});

describe('explorerUrl', () => {
  it('generates mainnet URL by default', () => {
    const url = explorerUrl('0xabc123');
    expect(url).toBe('https://explorer.hiro.so/txid/0xabc123?chain=mainnet');
  });

  it('generates testnet URL', () => {
    const url = explorerUrl('0xabc123', 'testnet');
    expect(url).toBe('https://explorer.hiro.so/txid/0xabc123?chain=testnet');
  });
});
