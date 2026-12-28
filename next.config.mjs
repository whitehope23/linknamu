/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Next.js 14의 이미지 최적화 API에는 패치되지 않은 보안 취약점이 있어 사용하지 않는다.
    unoptimized: true,
  },
};

export default nextConfig;
