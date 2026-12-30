/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Drops the `X-Powered-By: Next.js` response header. It tells nobody
  // anything useful and hands an attacker one free fact about the stack.
  poweredByHeader: false,
  // Lets Gmail read the public marketing images when a draft is being written.
  async headers() {
    return [
      {
        source: '/social/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: 'https://mail.google.com' },
          { key: 'Vary', value: 'Origin' },
        ],
      },
    ];
  },
};

export default nextConfig;
