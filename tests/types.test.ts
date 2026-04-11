import { describe, it, expect } from 'vitest';
import type {
  POSVaultConfig,
  ContractNames,
  DepositRecord,
  UserStats,
  VaultInfo,
  Proposal,
  ProposalResult,
  VoteRecord,
  TxResult,
} from '../src/types.js';

describe('type definitions', () => {
  it('POSVaultConfig accepts partial config', () => {
    const config: POSVaultConfig = { network: 'mainnet' };
    expect(config.network).toBe('mainnet');
    expect(config.deployer).toBeUndefined();
  });

  it('POSVaultConfig accepts all fields', () => {
    const config: POSVaultConfig = {
      deployer: 'SP123',
      network: 'testnet',
      contractNames: { vaultCore: 'vault-v5' },
    };
    expect(config.deployer).toBe('SP123');
  });

  it('VaultInfo shape is correct', () => {
    const info: VaultInfo = {
      totalStxLocked: 1000000n,
      totalDepositors: 5n,
      rewardRate: 100n,
      isPaused: false,
      currentBlock: 50000n,
    };
    expect(info.totalStxLocked).toBe(1000000n);
    expect(info.isPaused).toBe(false);
  });

  it('DepositRecord shape is correct', () => {
    const record: DepositRecord = {
      amount: 500000n,
      depositBlock: 100n,
      lastClaimBlock: 200n,
      totalRewardsClaimed: 50000n,
    };
    expect(record.amount).toBe(500000n);
  });

  it('Proposal shape is correct', () => {
    const proposal: Proposal = {
      proposer: 'SP123',
      title: 'Test',
      description: 'Test proposal',
      proposalType: 'reward-rate',
      value: 200n,
      startBlock: 100n,
      endBlock: 1108n,
      votesFor: 50n,
      votesAgainst: 10n,
      totalVoters: 5n,
      executed: false,
      passed: false,
    };
    expect(proposal.title).toBe('Test');
  });
});
