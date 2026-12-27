/** @type {import('next').NextConfig} */
const nextConfig = {
  // The certificates page used to live at /photos; keep old links working.
  async redirects() {
    return [{ source: '/photos', destination: '/certificates', permanent: true }];
  },
};

export default nextConfig;
