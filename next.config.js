/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost', 'n8n.codcrafters.org', 'usman.codcrafters.org'],
  },
  async redirects() {
    return [
      {
        source: '/github',
        destination: 'https://github.com/UsmanGhias/odoo-n8n',
        permanent: true,
      },
      {
        source: '/linkedin',
        destination: 'https://www.linkedin.com/posts/m-usmanghias_automation-opensource-nocode-activity-7350615353934159872-6IKT',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig 