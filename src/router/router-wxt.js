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
	}
]
