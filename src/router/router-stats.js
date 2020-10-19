//路由
export default [
	{
		path: '/dlrzList',
		name: 'dlrzList',
		component: () => import('@/pages/stats/dlrz')
	},
	{
		path: '/tjbjl',
		name: 'tjbjl',
		component: () => import('@/pages/stats/tjbjl')
	},{
		path: '/bjxl',
		name: 'bjxl',
		component: () => import('@/pages/stats/bjxl')
	},

] 
