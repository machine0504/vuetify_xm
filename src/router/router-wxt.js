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
		path: '/seller',
		name: 'seller',
		component: () => import('@/pages/seller/seller')
	},{
		path: '/buyer',
		name: 'buyer',
		component: () => import('@/pages/buyer/buyer')
	},{
		path: '/mortgage',
		name: 'mortgage',
		component: () => import('@/pages/mortgage/mortgage')
	},{
		path: '/list',
		name: 'list',
		component: () => import('@/pages/list/list')
	},{
		path: '/detail',
		name: 'detail',
		component: () => import('@/pages/detail/detail')
	},{
		path: '/process',
		name: 'process',
		component: () => import('@/pages/process/process')
	},{
		path: '/pdf-view',
		name: 'pdf-view',
		component: () => import('@/pages/pdfView/pdfView')
	}
]