//路由 applclfyzy
export default [
	{
		path: '/applyclfzy',
		name: 'applyclfzy',
		component: () => import('@/pages/apply/applyclfzy'),
		meta: {
			keepAlive: true,
			auth:true
		}
	}, {
		path: '/applyzydy',
		name: 'applyzydy',
		component: () => import('@/pages/apply/applyzydy'),
		meta: {
			keepAlive: true,
			auth:true
		}
	}, {
		path: '/applyzy',
		name: 'applyzy',
		component: () => import('@/pages/apply/applyzy'),
		meta: {
			keepAlive: true,
			auth:true
		}
	},{
		path: '/applytys',
		name: 'applytys',
		component: () => import('@/pages/apply/applytys'),
		meta: {
			keepAlive: true,
			auth:true
		}
	},
	{
		path: '/applygrm',
		name: 'applygrm',
		component: () => import('@/pages/apply/applygrm'),
		meta: {
			keepAlive: true,
			auth:true
		}
	}, {
		path: '/applygw',
		name: 'applygw',
		component: () => import('@/pages/apply/applygw'),
		meta: {
			keepAlive: true,
			auth:true
		}
	}, {
		path: '/applygnr',
		name: 'applygnr',
		component: () => import('@/pages/apply/applygnr'),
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
	}
]