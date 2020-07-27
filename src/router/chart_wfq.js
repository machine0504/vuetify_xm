export default [{
	path: '/chart',
	name: 'chart',
	component: () => import('../pages/chart/mychart'),
},{
	path: '/mymap',
	name: 'mymap',
	component: () => import('../pages/chart/maptest'),
}]
