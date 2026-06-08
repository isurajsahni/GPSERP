// Demo deployment with mock data — disallow all crawlers.
export default function robots() {
  return {
    rules: { userAgent: '*', disallow: '/' },
  };
}
