/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // react-pdf imports the modern pdf.js build, which crashes on older browsers
  // (e.g. iOS < 18) because it calls URL.parse/Promise.withResolvers unguarded.
  // Point it at the legacy build, which ships polyfills. Turbopack is used by
  // `next dev`, webpack by `next build`, so both need the alias.
  turbopack: {
    resolveAlias: {
      "pdfjs-dist": "pdfjs-dist/legacy/build/pdf.mjs",
    },
  },
  webpack: (config) => {
    config.resolve.alias["pdfjs-dist$"] = "pdfjs-dist/legacy/build/pdf.mjs"
    return config
  },
}

export default nextConfig
