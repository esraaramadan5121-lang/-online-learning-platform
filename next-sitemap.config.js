/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://elvora.business',
  generateRobotsTxt: true,
  sitemapSize: 7000,
  exclude: ['/404'],
}
