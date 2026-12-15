/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // 性能优化
  compress: true,
  poweredByHeader: false,

  // SEO 优化配置
  trailingSlash: false, // 不带尾斜杠的规范 URL（SEO）

  // 预渲染优化
  experimental: {
    // 优化图片加载
    optimizePackageImports: ['react'],
  },

  // 安全头配置
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig