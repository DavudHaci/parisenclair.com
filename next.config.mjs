/** @type {import('next').NextConfig} */
const nextConfig = {
  // Génère un site 100 % statique dans /out (hébergeable partout).
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  // ESLint n'est pas installé dans ce projet : ne pas le lancer pendant le build.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
