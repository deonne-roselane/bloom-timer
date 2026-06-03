/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/peony-bloom.webm',
        headers: [{ key: 'Content-Type', value: 'video/webm' }],
      },
      {
        source: '/peony-bloom.mov',
        headers: [
          { key: 'Content-Type', value: 'video/quicktime' },
          { key: 'Accept-Ranges', value: 'bytes' },
        ],
      },
    ];
  },
};

export default nextConfig;
