import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 85, 90],
  },
  sassOptions: {
    includePaths: [path.join(process.cwd(), 'src', 'styles')],
    silenceDeprecations: ['legacy-js-api'],
  },
};

export default nextConfig;
