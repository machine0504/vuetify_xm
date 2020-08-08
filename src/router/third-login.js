//路由
export default [
	//铜陵市
	{
		path: '/third-login-tls-pc',
		name: 'third-login-tls-pc',
		component: () => import('@/pages/thirdLogin/third-login-tls-pc')
	},
	{
		path: '/third-login-tls-mobile',
		name: 'third-login-tls-mobile',
		component: () => import('@/pages/thirdLogin/third-login-tls-mobile')
	},
	//连云港
	{
		path: '/third-login-lyg-mobile',
		name: 'third-login-lyg-mobile',
		component: () => import('@/pages/thirdLogin/third-login-lyg-mobile')
	}
]