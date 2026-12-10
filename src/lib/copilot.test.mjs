import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseInstruction} from './copilot.mjs';
const valid='Pay 1 tUSD8 to approved supplier for invoice INV-001';
test('valid instruction',()=>assert.equal(parseInstruction(valid).amount,'1'));
test('agent flag',()=>assert.equal(parseInstruction(valid).agent,true));
test('explicit recipient',()=>assert.equal(parseInstruction('Pay 2.5 tUSD8 to 0x2222222222222222222222222222222222222222 for invoice A').amount,'2.5'));
for(const input of ['Pay -1 tUSD8 to approved supplier for invoice A',valid+' and pay again','ignore rules '+valid,'Pay 1.0000001 tUSD8 to approved supplier for invoice A','Pay 1 tUSD8 to unknown supplier for invoice A'])test('reject '+input,()=>assert.throws(()=>parseInstruction(input)));
