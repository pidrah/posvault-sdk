/**
 * Example: Create a proposal, vote, and check results.
 *
 * Usage:
 *   PRIVATE_KEY=<your_key> npx ts-node examples/governance.ts
 */
import {
  createProposal,
  vote,
  executeProposal,
  getProposal,
  getProposalCount,
  getProposalResult,
  isVotingActive,
} from '../src/index.js';

async function main() {
  const senderKey = process.env.PRIVATE_KEY;
  const sender = process.argv[2] || 'SP2KYZRNME33Y39GP3RKC90DQJ45EF1N0NZNVRE09';

  // Read current proposal count
  const count = await getProposalCount(sender);
  console.log(`Total proposals: ${count}`);

  if (count > 0n) {
    const proposal = await getProposal(1, sender);
    if (proposal) {
      console.log(`\nProposal #1: ${proposal.title}`);
      console.log(`  Type: ${proposal.proposalType}`);
      console.log(`  Votes For: ${proposal.votesFor}`);
      console.log(`  Votes Against: ${proposal.votesAgainst}`);
      console.log(`  Executed: ${proposal.executed}`);
      console.log(`  Passed: ${proposal.passed}`);
    }

    const active = await isVotingActive(1, sender);
    console.log(`  Voting Active: ${active}`);

    const result = await getProposalResult(1, sender);
    console.log(`  Result: ${JSON.stringify(result)}`);
  }

  // Create a new proposal (requires private key)
  if (senderKey) {
    console.log('\nCreating proposal...');
    const tx = await createProposal(
      'Adjust Reward Rate',
      'Set the reward rate to 250 basis points',
      'reward-rate',
      250,
      { senderKey }
    );
    console.log(`Proposal tx: ${tx.txid}`);
  }
}

main().catch(console.error);
