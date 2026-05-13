import type { NextConfig } from 'next';

/**
 * Next.js blocks cross-origin access to dev-only routes (HMR WebSocket, etc.).
 * Tunnels (ngrok, cloudflared) serve the app from a public host — that host must be allowed.
 * Extra hostnames: NEXT_ALLOWED_DEV_ORIGINS=comma,separated,hostnames (no https://).
 */
const extraAllowedDevOrigins: string[] =
  process.env.NEXT_ALLOWED_DEV_ORIGINS?.split(',')
    .map((item: string) => item.trim().toLowerCase())
    .filter((item: string) => item.length > 0) ?? [];

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    '*.ngrok-free.app',
    '*.ngrok.io',
    '*.ngrok.app',
    '*.trycloudflare.com',
    ...extraAllowedDevOrigins,
  ],
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
