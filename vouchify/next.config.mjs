/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Drops the `X-Powered-By: Next.js` response header. It tells nobody
  // anything useful and hands an attacker one free fact about the stack.
  poweredByHeader: false,
  // Public marketing images only: readable when building a listing or a draft.
  async headers() {
    return [
      {
        source: '/social/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
        ],
      },
    ];
  },
};

export default nextConfig;
