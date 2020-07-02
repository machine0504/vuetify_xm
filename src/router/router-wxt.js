//路由
export default [
	{
		path: '/entry',
		name: 'entry',
		component: () => import('@/pages/entry/entry')
	},{
		path: '/my-houses',
		name: 'my-houses',
		component: () => import('@/pages/my-houses/my-houses')
	},{
		path: '/houses',
		name: 'houses',
		component: () => import('@/pages/houses/houses'),
		meta: {
		    keepAlive: true
		}
	},{
		path: '/apply',
		name: 'apply',
		component: () => import('@/pages/apply/apply'),
		meta: {
		    keepAlive: true
		}
	},{
		path: '/seller',
		name: 'seller',
		component: () => import('@/pages/seller/seller')
	},{
		path: '/buyer',
		name: 'buyer',
		component: () => import('@/pages/buyer/buyer')
	},{
		path: '/validatecode',
		name: 'validatecode',
		component: () => import('@/pages/validatecode/validatecode'),
		meta: {
		    keepAlive: true,
			auth:true
		}
	},{
		path: '/share',
		name: 'share',
		component: () => import('@/pages/share/share')
	},{
		path: '/list',
		name: 'list',
		component: () => import('@/pages/list/list')
	},{
		path: '/detail',
		name: 'detail',
		component: () => import('@/pages/detail/detail'),
		meta: {
		    keepAlive: true
		}
	},{
		path: '/process',
		name: 'process',
		component: () => import('@/pages/process/process')
	},{
		path: '/pdf-view',
		name: 'pdf-view',
		component: () => import('@/pages/pdfView/pdfView')
	},{
		path: '/examine',
		name: 'examine',
		component: () => import('@/pages/examine/examine'),
		meta: {
		    keepAlive: true,
			auth:true
		}
	}
]