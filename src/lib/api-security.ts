
import { Redis } from '@upstash/redis';
import { createHash } from 'node:crypto';

const script = `
local retry = 0
for i = 1, #KEYS do
  local count = tonumber(redis.call('GET', KEYS[i]) or '0')
  local limit = tonumber(ARGV[(i-1)*2+1])
  if count >= limit then
    retry = math.max(retry, redis.call('TTL', KEYS[i]))
  end
end
if retry > 0 then return retry end
for i = 1, #KEYS do
  local count = redis.call('INCR', KEYS[i])
  if count == 1 then
    redis.call('EXPIRE', KEYS[i], tonumber(ARGV[i*2]))
  end
end
return 0
`;

export async function protect(
  request: Request,
  route: 'copilot' | 'inspect'
): Promise<Response | null> {
  const headers = {
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  };

  const reject = (
    error: string,
    status: number,
    extra: Record<string, string> = {}
  ) => Response.json(
    { error },
    { status, headers: { ...headers, ...extra } }
  );

  const origin = request.headers.get('origin');

  if (origin && origin !== new URL(request.url).origin) {
    return reject('Cross-origin request rejected', 403);
  }

  const contentType = request.headers
    .get('content-type')?.split(';')[0].trim().toLowerCase();

  if (contentType !== 'application/json') {
    return reject('JSON required', 415);
  }

  if (Number(request.headers.get('content-length') || 0) > 4096) {
    return reject('Request too large', 413);
  }

  try {
    const redis = new Redis({ url: (process.env.UPSTASH_REDIS_REST_URL || "").trim(), token: (process.env.UPSTASH_REDIS_REST_TOKEN || "").trim() });

    const ip = process.env.VERCEL
      ? request.headers.get('x-vercel-forwarded-for')
        ?.split(',')[0].trim() || 'unknown'
      : 'local';

    const client = createHash('sha256')
      .update(ip).digest('hex').slice(0, 32);

    const minute = Math.floor(Date.now() / 60000);
    const day = Math.floor(Date.now() / 86400000);

    const prefix = 'sentinel:v3:' + route;

    const keys = [
      `${prefix}:client:${client}:${minute}`,
      `${prefix}:global:${minute}`,
      `${prefix}:daily:${day}`
    ];

    const limits = route === 'copilot'
      ? [8, 120, 30, 120, 500, 172800]
      : [30, 120, 120, 120, 3000, 172800];

    const retry = await redis.eval<number[], number>(
      script, keys, limits
    );

    if (retry > 0) {
      return reject(
        'Request limit reached. Please try again later.',
        429,
        { 'Retry-After': String(retry) }
      );
    }

    if (retry !== 0) {
      return reject('Security service unavailable', 503);
    }

    return null;

  } catch {
    return reject(
      'Security service temporarily unavailable.',
      503
    );
  }
}

export async function readLimitedJSON(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error('Missing body');

  const decoder = new TextDecoder('utf-8', { fatal: true });
  let size = 0;
  let raw = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      size += value.byteLength;

      if (size > 4096) {
        await reader.cancel();
        throw new Error('Request too large');
      }

      raw += decoder.decode(value, { stream: true });
    }

    raw += decoder.decode();
    return JSON.parse(raw);
  } finally {
    reader.releaseLock();
  }
}



