/** @type {import('next').NextConfig} */
const vercelHost = process.env.VERCEL_URL;
const publicUrl = process.env.NEXT_PUBLIC_APP_URL
  || (vercelHost ? `https://${vercelHost}` : "");

const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_APP_URL: publicUrl,
  },
};

export default nextConfig;
