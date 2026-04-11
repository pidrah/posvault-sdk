/**
 * Example: Deposit STX into the vault and later withdraw.
 *
 * Usage:
 *   PRIVATE_KEY=<your_key> npx ts-node examples/deposit-and-withdraw.ts
 */
import { deposit, withdraw, claimRewards, getDeposit, getPendingRewards, microToStx, stxToMicro } from '../src/index.js';

async function main() {
  const senderKey = process.env.PRIVATE_KEY;
  if (!senderKey) {
    console.error('Set PRIVATE_KEY env variable');
    process.exit(1);
  }

  const amountSTX = 1; // 1 STX
  console.log(`Depositing ${amountSTX} STX...`);
  const depositResult = await deposit(Number(stxToMicro(amountSTX)), { senderKey });
  console.log(`Deposit tx: ${depositResult.txid}`);

  console.log('\nWaiting for confirmation (check explorer)...');
  console.log('After confirmation, claim rewards:');

  // Claim rewards
  // const claimResult = await claimRewards({ senderKey });
  // console.log(`Claim tx: ${claimResult.txid}`);

  // Withdraw
  // const withdrawResult = await withdraw({ senderKey });
  // console.log(`Withdraw tx: ${withdrawResult.txid}`);
}

main().catch(console.error);
