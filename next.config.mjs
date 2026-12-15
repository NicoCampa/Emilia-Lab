/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  // Keep the original origin on same-site language rewrites, including loopback IPs.
  skipMiddlewareUrlNormalize: true,
};

export default nextConfig;
