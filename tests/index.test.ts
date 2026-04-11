import { describe, it, expect } from 'vitest';
import * as sdk from '../src/index.js';

describe('SDK exports', () => {
  it('exports constants', () => {
    expect(sdk.DEPLOYER).toBeDefined();
    expect(sdk.CONTRACT_NAMES).toBeDefined();
    expect(sdk.REWARD_CYCLE_LENGTH).toBeDefined();
    expect(sdk.VOTING_PERIOD).toBeDefined();
    expect(sdk.TOKEN_DECIMALS).toBeDefined();
    expect(sdk.TOKEN_SYMBOL).toBeDefined();
    expect(sdk.MAX_SUPPLY).toBeDefined();
  });

  it('exports read-only functions', () => {
    expect(typeof sdk.getVaultInfo).toBe('function');
    expect(typeof sdk.getDeposit).toBe('function');
    expect(typeof sdk.getUserStats).toBe('function');
    expect(typeof sdk.getPendingRewards).toBe('function');
    expect(typeof sdk.getRewardRate).toBe('function');
    expect(typeof sdk.isPaused).toBe('function');
    expect(typeof sdk.getTokenBalance).toBe('function');
    expect(typeof sdk.getTotalSupply).toBe('function');
    expect(typeof sdk.getProposal).toBe('function');
    expect(typeof sdk.getProposalCount).toBe('function');
    expect(typeof sdk.isVotingActive).toBe('function');
  });

  it('exports server functions', () => {
    expect(typeof sdk.deposit).toBe('function');
    expect(typeof sdk.withdraw).toBe('function');
    expect(typeof sdk.claimRewards).toBe('function');
    expect(typeof sdk.setRewardRate).toBe('function');
    expect(typeof sdk.togglePause).toBe('function');
    expect(typeof sdk.createProposal).toBe('function');
    expect(typeof sdk.vote).toBe('function');
    expect(typeof sdk.executeProposal).toBe('function');
    expect(typeof sdk.sendSTX).toBe('function');
  });

  it('exports browser functions', () => {
    expect(typeof sdk.connectWallet).toBe('function');
    expect(typeof sdk.disconnectWallet).toBe('function');
    expect(typeof sdk.depositSTX).toBe('function');
    expect(typeof sdk.withdrawSTX).toBe('function');
    expect(typeof sdk.claimRewardsBrowser).toBe('function');
  });

  it('exports utility functions', () => {
    expect(typeof sdk.stxToMicro).toBe('function');
    expect(typeof sdk.microToStx).toBe('function');
    expect(typeof sdk.formatAddress).toBe('function');
    expect(typeof sdk.formatNumber).toBe('function');
    expect(typeof sdk.explorerUrl).toBe('function');
  });
});
