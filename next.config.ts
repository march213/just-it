import type { NextConfig } from 'next'

const config: NextConfig = {
  reactCompiler: true,
  async redirects() {
    const chapters = {
      platform: 'platform',
      presence: 'rollouts',
      experience: 'rollouts',
      rollouts: 'rollouts',
      review: 'review',
      listings: 'details',
      checkout: 'details',
      details: 'details',
    }

    return [
      { source: '/proto/home', destination: '/', permanent: false },
      { source: '/proto/home/resume', destination: '/resume', permanent: false },
      ...Object.entries(chapters).map(([slug, chapter]) => ({
        source: '/proto/home/studio/' + slug,
        destination: '/dapper#' + chapter,
        permanent: false,
      })),
    ]
  },
}

export default config
