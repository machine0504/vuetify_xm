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
  devServer: {
		open: true,
		https: false,
		//hotOnly:false,
		proxy: {
			// 配置跨域
      
			'/api': {
				//祥哥地址
				// target:'https://34784h32y7.imdo.co/iinew-ui',
				//测试服务器地址
				//target: 'http://180.142.131.11:30003/ii-ui',
        target:'http://34784h32y7.imdo.co:80/ii-ui',
          onProxyReq(proxyReq){
            proxyReq.removeHeader('origin')
        }, // 代理的接口域名以及端口号；
				// target:'https://3415001g53.goho.co/xilewu-ui',
				ws: true, // 支持ws协议；websocket的缩写；
				changeOrigin: true, // 是否跨域
				pathRewrite: { // 路径替换
					'^/api': ''
				}
			},
      '/api2': {
				//祥哥地址
				// target:'https://34784h32y7.imdo.co/iinew-ui',
				//测试服务器地址
				target: 'http://180.142.131.11:30003/ii-ui',
          onProxyReq(proxyReq){
            proxyReq.removeHeader('origin')
        }, // 代理的接口域名以及端口号；
				// target:'https://3415001g53.goho.co/xilewu-ui',
				ws: true, // 支持ws协议；websocket的缩写；
				changeOrigin: true, // 是否跨域
				pathRewrite: { // 路径替换
					'^/api2': ''
				}
			},
		}
	},
  // devServer: {
  //   https:true,
  //   // disableHostCheck:true
  // }
  //去除首页加载全部js
  // chainWebpack: config =>{
  //   config.plugins.delete('prefetch')
  //   config.plugins.delete('preload')
  // },
  //代码分包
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
        },
      },
    }
  }
}
