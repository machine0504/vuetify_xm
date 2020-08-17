export default [{
	path: '/chart',
	name: 'chart',
	component: () => import('../pages/chart/mychart'),
},{
	path: '/mymap',
	name: 'mymap',
	component: () => import('../pages/chart/maptest'),
},
	{
		path: '/xtsx',
		name: 'xtsx',
		component: () => import('@/pages/apply/xtsx'),
		meta: {
			keepAlive: true,
			auth:true
		}
	},{
		path: '/xtsxsp',
		name: 'xtsxsp',
		component: () => import('@/pages/apply/xtsxsp'),
		meta: {
			keepAlive: true,
			auth:true
		}
	}, {
		path: '/xtsxlist',
		name: 'xtsxlist',
		component: () => import('@/pages/list/xtsxlist'),
		meta: {
			auth: true
		}
	}]
