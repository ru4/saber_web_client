const { defineConfig } = require('@vue/cli-service');
const webpack = require('webpack'); // Import webpack

module.exports = defineConfig({
  transpileDependencies: true,

  configureWebpack: {
    devtool: 'source-map',
    optimization: {
      splitChunks: {
        chunks: 'all',
        minSize: 20000,
        maxSize: 500 * 1024, // 500 KiB
        minChunks: 1,
        maxAsyncRequests: 5,
        maxInitialRequests: 3,
        automaticNameDelimiter: '~',
        cacheGroups: {
          defaultVendors: {
            test: /[\\/]node_modules[\\/]/,
            priority: -10,
            reuseExistingChunk: true
          },
          default: {
            minChunks: 2,
            priority: -20,
            reuseExistingChunk: true
          }
        }
      }
    },
    plugins: [
      // Add DefinePlugin to inject feature flags
      new webpack.DefinePlugin({
        __VUE_OPTIONS_API__: JSON.stringify(true), // Enable Options API
        __VUE_PROD_DEVTOOLS__: JSON.stringify(false), // Disable devtools in production
        __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: JSON.stringify(false), // Disable hydration mismatch details
        __VUE_COMPAT__: JSON.stringify(false), // Disable Vue 2 compatibility mode

      })
    ]
  },

  pluginOptions: {
    i18n: {
      locale: 'en',
      fallbackLocale: 'en',
      localeDir: 'locales',
      enableLegacy: false,
      runtimeOnly: false,
      compositionOnly: false,
      fullInstall: true
    }
  },

});
