import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import solc from 'solc';
import ganache from 'ganache';
import {BrowserProvider,ContractFactory,id} from 'ethers';
const sources=Object.fromEntries(['SentinelVault','MockUSD'].map(n=>[n+'.sol',{content:fs.readFileSync('contracts/'+n+'.sol','utf8')} ]));
const out=JSON.parse(solc.compile(JSON.stringify({language:'Solidity',sources,settings:{evmVersion:'shanghai',outputSelection:{'*':{'*':['abi','evm.bytecode.object']}}}}),{import:p=>{try{return {contents:fs.readFileSync('node_modules/'+p,'utf8')}}catch{return {error:'Missing '+p}}}}));
assert.equal((out.errors||[]).filter(e=>e.severity==='error').map(e=>e.formattedMessage).join('\n'),'');
const unit=1000000n;
test('vault settlement and adversarial checks',async t=>{
 const chain=ganache.provider({logging:{quiet:true},chain:{hardfork:'shanghai'}});
 try{
 const p=new BrowserProvider(chain); p.pollingInterval=50;
 const [owner,agent,recipient,stranger]=await Promise.all([0,1,2,3].map(i=>p.getSigner(i)));
 const addr=await recipient.getAddress(); const outsider=await stranger.getAddress();
 async function deploy(n,args=[]){const c=out.contracts[n+'.sol'][n];const v=await new ContractFactory(c.abi,c.evm.bytecode.object,owner).deploy(...args);await v.waitForDeployment();return v;}
 const token=await deploy('MockUSD');const vault=await deploy('SentinelVault',[await token.getAddress(),1000n*unit,600n*unit,200n*unit]);
 const send=async promise=>{await (await promise).wait()};
 await send(token.transfer(await vault.getAddress(),1000n*unit));await send(vault.setRecipient(addr,true));await send(vault.setAgent(await agent.getAddress(),true));
 const deadline=BigInt((await p.getBlock('latest')).timestamp+3600);
 const pay=(actor,key,who,amount,end=deadline)=>vault.connect(actor).pay.staticCall(id(key),who,amount*unit,end);
 await t.test('authorized agent settles',async()=>{await send(vault.connect(agent).pay(id('one'),addr,100n*unit,deadline));assert.equal(await token.balanceOf(addr),100n*unit);assert.equal(await vault.paid(id('one')),true)});
 for(const [name,fn] of [['duplicate',()=>pay(agent,'one',addr,100n)],['unknown recipient',()=>pay(agent,'two',outsider,1n)],['unknown agent',()=>pay(stranger,'two',addr,1n)],['zero amount',()=>pay(agent,'two',addr,0n)],['expired',()=>pay(agent,'two',addr,1n,1n)],['review required',()=>pay(agent,'two',addr,201n)],['payment cap',()=>pay(owner,'two',addr,601n)]]) await t.test(name,async()=>assert.rejects(fn));
 await t.test('owner authorizes reviewed payment',async()=>{await send(vault.pay(id('two'),addr,600n*unit,deadline));assert.equal(await token.balanceOf(addr),700n*unit)});
 await t.test('daily cap',async()=>assert.rejects(()=>pay(owner,'three',addr,301n)));
 await t.test('pause',async()=>{await send(vault.setPaused(true));await assert.rejects(()=>pay(owner,'three',addr,1n))});
 await t.test('unauthorized policy edit',async()=>assert.rejects(()=>vault.connect(agent).setPolicy.staticCall(1,1,1)));
 }finally{await chain.disconnect()}
});
