const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

export interface TurnstileVerifyResult {
  success: boolean;
  error?: string;
}

interface SiteVerifyResponse {
  success: boolean;
  'error-codes'?: string[];
}

/**
 * Extracts the best-effort client IP address from request headers.
 */
export function extractClientIp(headersList: Headers): string | undefined {
  const cfIp = headersList.get('cf-connecting-ip');
  if (cfIp) return cfIp.trim();

  const forwardedFor = headersList.get('x-forwarded-for');
  if (forwardedFor) {
    const firstIp = forwardedFor.split(',')[0]?.trim();
    if (firstIp) return firstIp;
  }

  const realIp = headersList.get('x-real-ip');
  if (realIp) return realIp.trim();

  return undefined;
}

/**
 * Verifies a Cloudflare Turnstile response token on the server.
 */
export async function verifyTurnstileToken(
  token: string | null | undefined,
  remoteIp?: string
): Promise<TurnstileVerifyResult> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY?.trim();

  if (!secretKey) {
    console.error('TURNSTILE_SECRET_KEY is not configured.');
    return {
      success: false,
      error: 'Security verification is not configured on the server.',
    };
  }

  const trimmedToken = typeof token === 'string' ? token.trim() : '';
  if (!trimmedToken) {
    return {
      success: false,
      error: 'Please complete the security verification before submitting.',
    };
  }

  const formData = new URLSearchParams();
  formData.append('secret', secretKey);
  formData.append('response', trimmedToken);
  if (remoteIp) {
    formData.append('remoteip', remoteIp);
  }

  try {
    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error('Turnstile siteverify HTTP error:', response.status);
      return {
        success: false,
        error: 'Unable to verify security check. Please try again.',
      };
    }

    const data = (await response.json()) as SiteVerifyResponse;

    if (!data.success) {
      console.warn('Turnstile verification rejected:', data['error-codes'] ?? []);
      return {
        success: false,
        error: 'Security verification failed or expired. Please try again.',
      };
    }

    return { success: true };
  } catch (error) {
    console.error('Turnstile verification error:', error);
    return {
      success: false,
      error: 'Unable to verify security check. Please try again.',
    };
  }
}
