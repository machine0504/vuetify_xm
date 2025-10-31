//路由
export default [
	//铜陵市
	{
		path: '/third-login-tls-pc',
		name: 'third-login-tls-pc',
		component: () => import('@/pages/thirdLogin/third-login-tls-pc')
	},
	{
		path: '/third-login-tls-pc-zww',
		name: 'third-login-tls-pc-zww',
		component: () => import('@/pages/thirdLogin/third-login-tls-pc-zww')
	},
	{
		path: '/third-login-tls-mobile',
		name: 'third-login-tls-mobile',
		component: () => import('@/pages/thirdLogin/third-login-tls-mobile')
	},
	//马鞍山市
	{
		path: '/third-login-mas-mobile',
		name: 'third-login-mas-mobile',
		component: () => import('@/pages/thirdLogin/third-login-mas-mobile')
	},
	//连云港
	{
		path: '/third-login-lyg-mobile',
		name: 'third-login-lyg-mobile',
		component: () => import('@/pages/thirdLogin/third-login-lyg-mobile')
	},
	//盐城市
	{
		path: '/third-login-ycs-mobile',
		name: 'third-login-ycs-mobile',
		component: () => import('@/pages/thirdLogin/third-login-ycs-mobile')
	},
	//盐城市租赁系统
	{
		path: '/third-login-ycszl',
		name: '/third-login-ycszl',
		component: () => import('@/pages/thirdLogin//third-login-ycszl')
	},
	//北海市
	{
		path: '/third-login-bh-mobile',
		name: 'third-login-bh-mobile',
		component: () => import('@/pages/thirdLogin/third-login-bh-mobile')
	},
	//太原市
	{
		path: '/third-login-ty-mobile',
		name: 'third-login-ty-mobile',
		component: () => import('@/pages/thirdLogin/third-login-ty-mobile')
	},
	//邢台市
	{
		path: '/third-login-xt-mobile',
		name: 'third-login-xt-mobile',
		component: () => import('@/pages/thirdLogin/third-login-xt-mobile')
	},
	//重庆渝快办app单点登录
	{
		path: '/third-login-ykb-mobile',
		name: 'third-login-ykb-mobile',
		component: () => import('@/pages/thirdLogin/third-login-ykb-mobile')
	},
	{
		path: '/third-login-ykb-pc',
		name: 'third-login-ykb-pc',
		component: () => import('@/pages/thirdLogin/third-login-ykb-pc')
	},
	//陕西延安单点登录
	{
		path: '/third-login-yanan-mobile',
		name: 'third-login-yanan-mobile',
		component: () => import('@/pages/thirdLogin/third-login-yanan-mobile')
	},
	//陕西宝鸡单点登录
	// {
	// 	path: '/third-login-bj-pc',
	// 	name: 'third-login-bj-pc',
	// 	component: () => import('@/pages/thirdLogin/third-login-bj-pc')
	// },
	//江苏政务APP-苏服办
	{
		path: '/third-login-jszw-mobile',
		name: 'third-login-jszw-mobile',
		component: () => import('@/pages/thirdLogin/third-login-jszw-mobile')
	},
	//微信小程序单点登录
	{
		path: '/third-login-wx-xcx',
		name: 'third-login-wx-xcx',
		component: () => import('@/pages/thirdLogin//third-login-wx-xcx')
	},
]