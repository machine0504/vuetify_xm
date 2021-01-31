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
	},{
		path: '/rank',
		name: 'rank',
		component: () => import('@/pages/stats/rank')
	},{
		path: '/zjrank',
		name: 'zjrank',
		component: () => import('@/pages/stats/zjrank'),
		meta: {
			auth: true
		}
	}, {
		path: '/yhrank',
		name: 'yhrank',
		component: () => import('@/pages/stats/yhrank'),
		meta: {
			auth: true
		}
	}, {
		path: '/kfqyrank',
		name: 'kfqyrank',
		component: () => import('@/pages/stats/kfqyrank'),
		meta: {
			auth: true
		}
	}

] 
