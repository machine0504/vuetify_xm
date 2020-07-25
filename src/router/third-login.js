//路由
export default [
	{
		path: '/third-login-tls-pc',
		name: 'third-login-tls-pc',
		component: () => import('@/pages/thirdLogin/third-login-tls-pc')
	},
	{
		path: '/third-login-tls-mobile',
		name: 'third-login-tls-mobile',
		component: () => import('@/pages/thirdLogin/third-login-tls-mobile')
	}
]