const withPlugins = require('next-compose-plugins');
const withTM = require('next-transpile-modules')(['shared-components']);
module.exports = withPlugins([withTM], {
  reactStrictMode: true,
  images: {
    domains: ['example.com'],
  },
});