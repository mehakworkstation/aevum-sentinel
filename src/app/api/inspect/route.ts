import { requestSchema, inspect, demoPolicy } from '../../../lib/risk';
export async function POST(request: Request) {
 try {
 const raw = await request.text();
 if(raw.length>8192) return Response.json({error:'Request too large'},{status:413});
 const parsed = requestSchema.safeParse(JSON.parse(raw));
 if(!parsed.success) return Response.json({error:'Invalid payment',issues:parsed.error.issues},{status:400});
 return Response.json(inspect(parsed.data,demoPolicy));
 } catch { return Response.json({error:'Invalid request'},{status:400}); }
}
