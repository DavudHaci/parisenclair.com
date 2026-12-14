/** @type {import('next').NextConfig} */
const nextConfig = {
  // Génère un site 100 % statique dans /out (hébergeable partout).
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
