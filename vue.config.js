module.exports = {
  "transpileDependencies": [
    "vuetify"
  ],
  //打包去除map文件
  productionSourceMap: false,
  //打包路径配置
  // 项目基础路径 '/ii'
  publicPath: '/ii',
  // 项目输出文件名 'dist'
  outputDir: 'ii',
  //资源路径
  assetsDir: '',
  //index.html(相对于输出文件) 'index.html'
  indexPath: 'index.html',
  // devServer: {
  //   https:true,
  //   // disableHostCheck:true
  // }
  configureWebpack:config =>{
    return {
      optimization: {
        splitChunks: {
          chunks: 'all',
          minSize: 50000,
          maxSize: 90000,
          minChunks: 1,
          maxAsyncRequests: 30,
          maxInitialRequests: 4,
          automaticNameDelimiter: '~',
          cacheGroups: {
              vendors: {
                  name: `chunk-vendors`,
                  test: /[\\/]node_modules[\\/]/,
                  priority: -10,
                  chunks: 'initial'
              },
              common: {
                  name: `chunk-common`,
                  minChunks: 2,
                  priority: -20,
                  chunks: 'initial',
                  reuseExistingChunk: true
              }
          }
        }
      },
    
    }
  }
}
