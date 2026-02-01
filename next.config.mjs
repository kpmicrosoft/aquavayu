/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Allow dev origins (add your LAN/dev host as needed)
  allowedDevOrigins: [
    'http://192.168.86.63:3000'
  ],
};

export default nextConfig;

