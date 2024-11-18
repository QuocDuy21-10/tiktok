// Ghi đè cấu hình Webpack bằng thư viện customize-cra
// Use babelrc
const { override, useBabelRc } = require('customize-cra');
module.exports = override(useBabelRc());
