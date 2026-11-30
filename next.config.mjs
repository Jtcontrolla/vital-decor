/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Unsplash's imgix CDN resizes and serves AVIF/WebP via auto=format.
    loader: "custom",
    loaderFile: "./lib/imageLoader.js",
  },
};
export default nextConfig;
