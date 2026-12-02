import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PostHog is served through our own domain (/ingest) so ad blockers
  // don't drop the analytics requests.
  async rewrites() {
    return [
      { source: '/ingest/static/:path*', destination: 'https://us-assets.i.posthog.com/static/:path*' },
      { source: '/ingest/array/:path*', destination: 'https://us-assets.i.posthog.com/array/:path*' },
      { source: '/ingest/:path*', destination: 'https://us.i.posthog.com/:path*' },
    ];
  },
  // Required so PostHog API calls with trailing slashes aren't redirected.
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
