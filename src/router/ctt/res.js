export default [
	// {
	// 	path: 'res/zd/list',
	// 	component: () => import('@/pages/ctt/res/zd/list'),
	// 	meta:{ title: '宗地'}
	// },
	{
		path: 'res/zh1/list',
		component: () => import('@/pages/ctt/res/zh1/list'),
		meta:{ title: '幢'}
	},
	// {
	// 	path: 'res/c1/list',
	// 	component: () => import('@/pages/ctt/res/c1/list'),
	// 	meta:{ title: '层'}
	// },
	// {
	// 	path: 'res/h/list',
	// 	component: () => import('@/pages/ctt/res/h/list'),
	// 	meta:{ title: '户'}
	// }
	{
		path: 'res/qzx/list',
		component: () => import('@/pages/ctt/res/qzx/list'),
		meta:{ title: '期转现新建'}
	},
	{
		path: 'res/qzx/qzxDetail',
		component: () => import('@/pages/ctt/res/qzx/qzxDetail'),
		meta:{ title: '期转现新建-详细'}
	},
]
