/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'feliztradeltd.store',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**', // Pozwól na wszystkie domeny HTTPS (użyj ostrożnie w produkcji)
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;

