/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: {
    // Ensuring no strict build blockers on Vercel for type warnings if generated properly
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
