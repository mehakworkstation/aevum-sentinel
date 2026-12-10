export function parseInstruction(text) {
 if(typeof text !== 'string' || text.length>500) throw Error('Enter one payment instruction, up to 500 characters.');
 const match=text.trim().match(/^pay\s+((?:0|[1-9]\d{0,11})(?:\.\d{1,6})?)\s+tUSD8\s+to\s+(approved supplier|0x[a-fA-F0-9]{40})\s+for\s+invoice\s+([A-Za-z0-9_-]{1,128})\.?$/i);
 if(!match) throw Error('Use: Pay 1 tUSD8 to approved supplier for invoice INV-001. Only one payment per instruction.');
 return {amount:match[1],recipient:match[2].toLowerCase()==='approved supplier'?'0x1111111111111111111111111111111111111111':match[2],invoiceId:match[3],agent:true};
}
