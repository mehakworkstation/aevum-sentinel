import fs from 'node:fs';
import solc from 'solc';
const name='SentinelVault';
const out=JSON.parse(solc.compile(JSON.stringify({language:'Solidity',sources:{[name+'.sol']:{content:fs.readFileSync('contracts/'+name+'.sol','utf8')}},settings:{evmVersion:'shanghai',outputSelection:{'*':{'*':['abi','evm.bytecode.object']}}}}),{import:p=>{try{return {contents:fs.readFileSync('node_modules/'+p,'utf8')}}catch{return {error:'Missing '+p}}}}));
const errors=(out.errors||[]).filter(e=>e.severity==='error');if(errors.length)throw Error(errors.map(e=>e.formattedMessage).join('\n'));
const c=out.contracts[name+'.sol'][name];fs.writeFileSync('../src/app/vault-artifact.ts','export const vaultAbi = '+JSON.stringify(c.abi)+' as const;\nexport const vaultBytecode = "0x'+c.evm.bytecode.object+'" as const;\n');console.log('Vault compiled successfully.');
