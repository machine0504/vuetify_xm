//路由
export default [
	{
		path: '/entry',
		name: 'entry',
		component: () => import('@/pages/entry/entry'),
		meta:{
			auth:true
		}
	}, {
		path: '/apply',
		name: 'apply',
		component: () => import('@/pages/apply/apply'),
		meta: {
			keepAlive: true,
			auth:true
		}
	}, {
		path: '/validatecode',
		name: 'validatecode',
		component: () => import('@/pages/validatecode/validatecode'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/share',
		name: 'share',
		component: () => import('@/pages/share/share'),
		meta: {
			auth: true
		}
	}, {
		path: '/list',
		name: 'list',
		component: () => import('@/pages/list/list'),
		meta: {
			auth: true
		}
	}, {
		path: '/search',
		name: 'search',
		component: () => import('@/pages/list/search'),
		meta: {
			auth: true
		}
	}, {
		path: '/listYuShou',
		name: 'listYuShou',
		component: () => import('@/pages/list/listYuShou'),
		meta: {
			auth: true
		}
	},
	{
		path: '/detail',
		name: 'detail',
		component: () => import('@/pages/detail/detail'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/process',
		name: 'process',
		component: () => import('@/pages/process/process'),
		meta: {
			auth: true
		}
	}, {
		path: '/pdf-view',
		name: 'pdf-view',
		component: () => import('@/pages/pdfView/pdfView')
	}, {
		path: '/examine',
		name: 'examine',
		component: () => import('@/pages/examine/examine'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/tlsPcLogin',
		name: 'tlsPcLogin',
		component: () => import('@/pages/thirdLogin/tlsPcLogin')
	}
]