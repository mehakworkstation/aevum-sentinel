import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inspect, demoPolicy, requestSchema } from './risk.ts';
const now=1700000000000;
const base={invoiceId:'INV-001',recipient:demoPolicy.recipients[0],amount:'100',expiresAt:now+60000,agent:false};
for(const [name,patch,expected] of [ ['valid',{},'ALLOW'],['duplicate',{invoiceId:'INV-PAID'},'BLOCK'],['recipient',{recipient:'0x2222222222222222222222222222222222222222'},'BLOCK'],['limit',{amount:'500.000001'},'BLOCK'],['expired',{expiresAt:now},'BLOCK'],['zero',{amount:'0'},'BLOCK'],['agent review',{agent:true,amount:'450'},'REVIEW']]){test(name,()=>assert.equal(inspect(requestSchema.parse({...base,...patch}),demoPolicy,now).decision,expected));}
test('paused',()=>assert.equal(inspect(base,{...demoPolicy,paused:true},now).decision,'BLOCK'));
test('budget',()=>assert.equal(inspect(base,{...demoPolicy,remaining:'99'},now).decision,'BLOCK'));
test('reject negative',()=>assert.equal(requestSchema.safeParse({...base,amount:'-1'}).success,false));

