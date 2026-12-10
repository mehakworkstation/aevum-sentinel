
import fs from 'node:fs';
import assert from 'node:assert/strict';
import solc from 'solc';
import ganache from 'ganache';
import {
  BrowserProvider,
  ContractFactory,
  formatUnits,
  id
} from 'ethers';

const unit = 1000000n;

const sources = Object.fromEntries(
  ['SentinelVault', 'MockUSD'].map(name => [
    name + '.sol',
    {
      content: fs.readFileSync(
        'contracts/' + name + '.sol', 'utf8'
      )
    }
  ])
);

const output = JSON.parse(solc.compile(
  JSON.stringify({
    language: 'Solidity',
    sources,
    settings: {
      evmVersion: 'shanghai',
      outputSelection: {
        '*': {
          '*': ['abi', 'evm.bytecode.object']
        }
      }
    }
  }),
  {
    import: path => {
      try {
        return {
          contents: fs.readFileSync(
            'node_modules/' + path, 'utf8'
          )
        };
      } catch {
        return { error: 'Missing ' + path };
      }
    }
  }
));

const errors = (output.errors || [])
  .filter(e => e.severity === 'error');

assert.equal(errors.length, 0,
  errors.map(e => e.formattedMessage).join('\n'));

const chain = ganache.provider({
  logging: { quiet: true },
  chain: { hardfork: 'shanghai' }
});

try {
  const provider = new BrowserProvider(chain);
  provider.pollingInterval = 50;

  const [owner, agent, recipient, stranger] =
    await Promise.all(
      [0, 1, 2, 3].map(i => provider.getSigner(i))
    );

  async function deploy(name, args = []) {
    const artifact = output.contracts[name + '.sol'][name];

    const contract = await new ContractFactory(
      artifact.abi,
      artifact.evm.bytecode.object,
      owner
    ).deploy(...args);

    await contract.waitForDeployment();
    return contract;
  }

  console.log('\n========================================');
  console.log('AEVUM SENTINEL');
  console.log('LOCAL BLOCKCHAIN SECURITY DEMONSTRATION');
  console.log('========================================');
  console.log('Mock stablecoin. No real money.\n');

  const token = await deploy('MockUSD');

  const vault = await deploy('SentinelVault', [
    await token.getAddress(),
    1000n * unit,
    600n * unit,
    200n * unit
  ]);

  const address = await recipient.getAddress();
  const outsider = await stranger.getAddress();

  await (await token.transfer(
    await vault.getAddress(), 1000n * unit
  )).wait();

  await (await vault.setRecipient(address, true)).wait();

  await (await vault.setAgent(
    await agent.getAddress(), true
  )).wait();

  const deadline = BigInt(
    (await provider.getBlock('latest')).timestamp + 3600
  );

  console.log('Vault:', await vault.getAddress());
  console.log('Daily limit: 1000 mock USD');
  console.log('Payment limit: 600 mock USD');
  console.log('Agent review threshold: 200 mock USD');

  const before = await token.balanceOf(address);

  const tx = await vault.connect(agent).pay(
    id('DEMO-001'),
    address,
    100n * unit,
    deadline
  );

  const receipt = await tx.wait();
  const after = await token.balanceOf(address);

  assert.equal(receipt.status, 1);
  assert.equal(after - before, 100n * unit);
  assert.equal(await vault.paid(id('DEMO-001')), true);

  console.log('\n[PASS] LEGITIMATE PAYMENT SETTLED');
  console.log('Transaction:', receipt.hash);
  console.log('Block:', receipt.blockNumber);
  console.log('Gas used:', receipt.gasUsed.toString());
  console.log('Balance before:', formatUnits(before, 6));
  console.log('Balance after:', formatUnits(after, 6));

  let passed = 1;

  async function blocked(name, actor, invoice, to, amount) {
    const balance = await token.balanceOf(
      await vault.getAddress()
    );

    const rejectedTx = await vault.connect(actor).pay(
      id(invoice),
      to,
      amount * unit,
      deadline,
      { gasLimit: 500000n }
    );

    let failedReceipt;

    try {
      await rejectedTx.wait();
    } catch (error) {
      failedReceipt = error.receipt;
    }

    assert.equal(failedReceipt?.status, 0,
      name + ' did not produce a reverted receipt');

    assert.equal(
      await token.balanceOf(await vault.getAddress()),
      balance
    );

    console.log('\n[PASS] ' + name);
    console.log('Transaction:', rejectedTx.hash);
    console.log('Receipt status: REVERTED');
    console.log('Vault funds unchanged');

    passed++;
  }

  await blocked(
    'DUPLICATE INVOICE BLOCKED',
    agent, 'DEMO-001', address, 100n
  );

  await blocked(
    'UNAUTHORIZED RECIPIENT BLOCKED',
    agent, 'DEMO-002', outsider, 1n
  );

  await blocked(
    'UNAUTHORIZED AGENT BLOCKED',
    stranger, 'DEMO-003', address, 1n
  );

  await blocked(
    'EXCESSIVE PAYMENT BLOCKED',
    owner, 'DEMO-004', address, 601n
  );

  await blocked(
    'HUMAN REVIEW THRESHOLD ENFORCED',
    agent, 'DEMO-005', address, 201n
  );

  await (await vault.setPaused(true)).wait();

  await blocked(
    'EMERGENCY PAUSE ENFORCED',
    owner, 'DEMO-006', address, 1n
  );

  console.log('\n========================================');
  console.log(`${passed}/7 DEMONSTRATION CHECKS PASSED`);
  console.log('LOCAL BLOCKCHAIN ONLY');
  console.log('========================================\n');

} finally {
  await chain.disconnect();
}
