
import {
  requestSchema,
  inspect,
  demoPolicy
} from '../../../lib/risk';

import {
  protect,
  readLimitedJSON
} from '../../../lib/api-security';

export async function POST(request: Request) {
  const denied = await protect(request, 'inspect');
  if (denied) return denied;

  const headers = {
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  };

  try {
    const body = await readLimitedJSON(request);
    const parsed = requestSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { error: 'Invalid payment' },
        { status: 400, headers }
      );
    }

    return Response.json(
      inspect(parsed.data, demoPolicy),
      { headers }
    );

  } catch (error) {
    const oversized = error instanceof Error
      && error.message === 'Request too large';

    return Response.json(
      { error: oversized
          ? 'Request too large'
          : 'Invalid request' },
      { status: oversized ? 413 : 400, headers }
    );
  }
}
