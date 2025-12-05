/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  
  redirects() {
    return [
      {
        source: '/docs',
        destination: 'https://docs.netlify.com/frameworks/next-js/overview/',
        permanent: false,
      },
      {
        source: '/github',
        destination: 'https://github.com/netlify-templates/next-platform-starter',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;