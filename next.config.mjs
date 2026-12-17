/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Photos are resized when the site is built (scripts/optimize-images.mjs); the loader picks the copy.
    loader: 'custom',
    loaderFile: './src/lib/imageLoader.js',
    // Together these are the widths that script makes. Change both places or neither.
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [128, 256, 384],
  },
  async redirects() {
    return [
      {
        // One canonical host: send www traffic to the apex domain
        source: '/:path*',
        has: [{ type: 'host', value: 'www.panevinonaples.com' }],
        destination: 'https://panevinonaples.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
