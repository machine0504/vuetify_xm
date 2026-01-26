const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: [
    'vuetify'
  ],
	configureWebpack: (config) => {
		config.resolve.fallback = {
			...config.resolve.fallback,
			url: false,
			path: false,
			fs: false,
			crypto: false,
			querystring: false,
			http:false,
			https:false,
			zlib:false
		};
	},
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
		// hotOnly:false,
		proxy: {
			// 配置跨域
			'/api': {
				//祥哥地址
				// target:'https://34784h32y7.imdo.co/iinew-ui',
				//测试服务器地址
				// target: 'http://180.142.131.11:30003/ii-ui', // 代理的接口域名以及端口号；
				// target:'https://3415001g53.goho.co/xilewu-ui',
				//北海服务器地址
				target: 'http://180.142.131.11:30003/ii-ui', // 代理的接口域名以及端口号；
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
				target: 'http://yth.bit-service.com:30770/ii-ui', // 代理的接口域名以及端口号；
				// target:'https://3415001g53.goho.co/xilewu-ui',
				ws: true, // 支持ws协议；websocket的缩写；
				changeOrigin: true, // 是否跨域
				pathRewrite: { // 路径替换
					'^/api2': ''
				}
			}
		}
	},
})
