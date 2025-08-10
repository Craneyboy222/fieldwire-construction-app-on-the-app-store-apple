const withPlugins = require('next-compose-plugins');
const withTM = require('next-transpile-modules')([]);
module.exports = withPlugins([withTM], {
  reactStrictMode: true,
  images: {
    domains: ['example.com'],
  },
});