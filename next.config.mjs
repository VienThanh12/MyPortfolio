/** @type {import('next').NextConfig} */
const nextConfig = {
  // Without this, a package-lock.json in a parent folder makes Next.js pick that folder as the project.
  outputFileTracingRoot: process.cwd(),
  // The certificates page used to live at /photos; keep old links working.
  async redirects() {
    return [{ source: '/photos', destination: '/certificates', permanent: true }];
  },
};

export default nextConfig;
