import { z } from 'zod';
import { getAddress, isAddress } from 'viem';
const address = z.string().refine(v => isAddress(v), 'Invalid wallet address').transform(v => getAddress(v).toLowerCase());
const money = z.string().regex(/^(0|[1-9]\d{0,11})(\.\d{1,6})?$/);
export const requestSchema = z.object({ invoiceId: z.string().trim().min(1).max(128), recipient: address, amount: money, expiresAt: z.number().int().positive(), agent: z.boolean().default(false) }).strict();
export type Payment = z.infer<typeof requestSchema>;
export type Policy = { recipients: string[]; perPayment: string; remaining: string; paidInvoices: string[]; paused: boolean };
const units = (v: string) => { const [a,b=''] = v.split('.'); return BigInt(a)*1000000n+BigInt(b.padEnd(6,'0')); };
export function inspect(payment: Payment, policy: Policy, now = Date.now()) {
 const findings: { code: string; severity: 'block'|'review'; message: string }[] = [];
 const block = (code:string,message:string) => findings.push({code,severity:'block',message});
 const amount = units(payment.amount);
 if(policy.paused) block('PAUSED','Payments are paused.');
 if(amount===0n) block('ZERO_AMOUNT','Payment must be positive.');
 if(payment.expiresAt<=now) block('EXPIRED','Payment authorization has expired.');
 if(policy.paidInvoices.includes(payment.invoiceId)) block('DUPLICATE','Invoice has already been settled.');
 if(!policy.recipients.some(a=>a.toLowerCase()===payment.recipient.toLowerCase())) block('UNKNOWN_RECIPIENT','Recipient is not on the approved list.');
 if(amount>units(policy.perPayment)) block('PAYMENT_LIMIT','Payment exceeds the per-payment limit.');
 if(amount>units(policy.remaining)) block('BUDGET_LIMIT','Payment exceeds the remaining budget.');
 if(payment.agent && amount*100n>=units(policy.perPayment)*80n) findings.push({code:'AGENT_REVIEW',severity:'review',message:'Agent payment is near the spending limit; human review required.'});
 return { decision: findings.some(f=>f.severity==='block')?'BLOCK':findings.length?'REVIEW':'ALLOW', findings, mode:'simulation', executable:false };
}
export const demoPolicy: Policy = { recipients:['0x1111111111111111111111111111111111111111'], perPayment:'500', remaining:'1200', paidInvoices:['INV-PAID'], paused:false };
