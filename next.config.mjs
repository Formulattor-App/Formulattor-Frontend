/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      { protocol: 'https',  hostname: '*.bing.com'  },
      { protocol: 'https',  hostname: '*.bing.net'  },
      { protocol: 'https',  hostname: '*.amazon.com'  },
      { protocol: 'https',  hostname: '*.googleusercontent.com' },
      { protocol: 'https',  hostname: '*.gstatic.com' },
      { protocol: 'https',  hostname: '*.googleapis.com' },
      { protocol: 'https',  hostname: '*.mozilla.net' },
    ],
  },
};

export default nextConfig;
