/**
 * Example: Read vault information and user deposit status.
 *
 * Usage:
 *   npx ts-node examples/read-vault-info.ts <STACKS_ADDRESS>
 */
import { getVaultInfo, getDeposit, getPendingRewards, getUserStats, microToStx } from '../src/index.js';

async function main() {
  const address = process.argv[2];
  if (!address) {
    console.error('Usage: npx ts-node examples/read-vault-info.ts <STACKS_ADDRESS>');
    process.exit(1);
  }

  console.log('Fetching vault info...');
  const vault = await getVaultInfo(address);
  console.log('Vault Info:');
  console.log(`  Total STX Locked: ${microToStx(vault.totalStxLocked)} STX`);
  console.log(`  Total Depositors: ${vault.totalDepositors}`);
  console.log(`  Reward Rate: ${vault.rewardRate}`);
  console.log(`  Paused: ${vault.isPaused}`);

  console.log('\nFetching your deposit...');
  const deposit = await getDeposit(address);
  if (deposit) {
    console.log(`  Amount: ${microToStx(deposit.amount)} STX`);
    console.log(`  Deposit Block: ${deposit.depositBlock}`);
    console.log(`  Total Rewards Claimed: ${microToStx(deposit.totalRewardsClaimed)} POS-GOV`);
  } else {
    console.log('  No active deposit found.');
  }

  console.log('\nPending rewards...');
  const rewards = await getPendingRewards(address);
  console.log(`  Pending: ${microToStx(rewards)} POS-GOV`);

  console.log('\nUser stats...');
  const stats = await getUserStats(address);
  console.log(`  Total Deposited: ${microToStx(stats.totalDeposited)} STX`);
  console.log(`  Total Withdrawn: ${microToStx(stats.totalWithdrawn)} STX`);
  console.log(`  Total Rewards: ${microToStx(stats.totalRewards)} POS-GOV`);
  console.log(`  Deposit Count: ${stats.depositCount}`);
}

main().catch(console.error);
