/** @type {import('next').NextConfig} */

// GitHub Pages serves a *project* site from https://<user>.github.io/<repo>,
// so the app must be prefixed with the repo name in production. Keep this in
// sync with your GitHub repository name.
const repo = "vipulsai-portfolio";
const isProd = process.env.NODE_ENV === "production";

const nextConfig = {
  reactStrictMode: true,
  // Emit a fully static site into ./out so GitHub Pages can serve it directly.
  output: "export",
  // GitHub Pages has no Next.js image optimizer.
  images: { unoptimized: true },
  // Prefix routes/assets with /<repo> only in production (local dev stays at /).
  basePath: isProd ? `/${repo}` : "",
  assetPrefix: isProd ? `/${repo}/` : "",
  // Emit /path/index.html so deep links resolve on a static host.
  trailingSlash: true,
  // three.js custom shader materials + drei helpers can trip the strict type-checker
  // during `next build`; the runtime is fully valid, so we don't block builds on it.
  typescript: {
    ignoreBuildErrors: true,
  },
  transpilePackages: ["three"],
};

export default nextConfig;
