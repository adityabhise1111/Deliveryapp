import type { CorsOptions } from 'cors';

/**
 * Parse comma-separated frontend origins from FRONT_END_URL and strip trailing slashes.
 */
export function getAllowedOrigins(): string[] {
    const raw = process.env.FRONT_END_URL || '';
    return raw
        .split(',')
        .map((origin) => origin.trim().replace(/\/+$/, ''))
        .filter(Boolean);
}

/**
 * Validate incoming request Origin against configured allowed origins (no wildcards with credentials).
 */
export function corsOriginValidator(
    origin: string | undefined,
    callback: (err: Error | null, allow?: boolean) => void
): void {
    if (!origin) {
        callback(null, true);
        return;
    }

    const normalizedOrigin = origin.trim().replace(/\/+$/, '');
    const allowedOrigins = getAllowedOrigins();

    if (allowedOrigins.includes(normalizedOrigin)) {
        callback(null, true);
        return;
    }

    callback(new Error(`CORS blocked for origin: ${origin}`));
}

export const corsOptions: CorsOptions = {
    origin: corsOriginValidator,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
};

/**
 * Cookie options compatible with cross-origin HTTPS in production and localhost in development.
 */
export function getAuthCookieOptions() {
    const isProduction = process.env.NODE_ENV === 'production' || Boolean(process.env.RENDER);
    return {
        httpOnly: true,
        sameSite: (isProduction ? 'none' : 'lax') as 'none' | 'lax',
        secure: isProduction,
    };
}
