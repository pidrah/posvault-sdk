import { describe, it, expect } from 'vitest';
import { DEPLOYER, CONTRACT_NAMES, REWARD_CYCLE_LENGTH, VOTING_PERIOD, TOKEN_DECIMALS, TOKEN_SYMBOL, MAX_SUPPLY } from '../src/constants.js';

describe('constants', () => {
  it('has a valid deployer address', () => {
    expect(DEPLOYER).toMatch(/^SP[A-Z0-9]+$/);
  });

  it('has all contract names', () => {
    expect(CONTRACT_NAMES.vaultCore).toBe('vault-core-v4');
    expect(CONTRACT_NAMES.governanceToken).toBe('governance-token');
    expect(CONTRACT_NAMES.proposalVoting).toBe('proposal-voting');
  });

  it('has valid reward cycle length', () => {
    expect(REWARD_CYCLE_LENGTH).toBe(144);
    expect(REWARD_CYCLE_LENGTH).toBeGreaterThan(0);
  });

  it('has valid voting period', () => {
    expect(VOTING_PERIOD).toBe(1008);
    expect(VOTING_PERIOD).toBeGreaterThan(REWARD_CYCLE_LENGTH);
  });

  it('has valid token config', () => {
    expect(TOKEN_DECIMALS).toBe(6);
    expect(TOKEN_SYMBOL).toBe('POS-GOV');
    expect(MAX_SUPPLY).toBe(100_000_000_000_000);
  });
});
