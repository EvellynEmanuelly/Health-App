/** @type {import('next').NextConfig} */
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://i.ytimg.com",
      "frame-src https://www.youtube-nocookie.com",
      "font-src 'self' data:",
      "connect-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      // Same-origin only: the app is embedded in an iframe inside the portfolio.
      "frame-ancestors 'self'",
    ].join("; "),
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
]

const basePath = process.env.BASE_PATH || ""

const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Static export for embedding inside the portfolio (BASE_PATH=/projetos/health-app).
  ...(basePath
    ? { output: "export", basePath, trailingSlash: true }
    : {
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }]
        },
      }),
}

export default nextConfig
