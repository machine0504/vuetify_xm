export default [
	{
		path: 'res/zd/list',
		component: () => import('@/pages/ctt/res/zd/list'),
		meta:{ title: '宗地'}
	},
	{
		path: 'res/zd/yw/detail',
		name: 'ctt-res-zd-yw-detail',
		component: () => import('@/pages/ctt/res/zd/detail'),
		meta:{ title: '宗地业务详情',cttBar: true}
	},
	{
		path: 'res/zd/change',
		name: 'ctt-res-zd-change',
		component: () => import('@/pages/ctt/res/zd/change'),
		meta:{ title: '宗地变更详情',cttBar: true}
	},
	{
		path: 'res/zd/split',
		name: 'ctt-res-zd-split',
		component: () => import('@/pages/ctt/res/zd/split'),
		meta:{ title: '宗地拆分详情',cttBar: true}
	},
	{
		path: 'res/zd/merge',
		name: 'ctt-res-zd-merge',
		component: () => import('@/pages/ctt/res/zd/merge'),
		meta:{ title: '宗地合并详情',cttBar: true}
	},
	{
		path: 'res/zh1/list',
		component: () => import('@/pages/ctt/res/zh1/list'),
		meta:{ title: '幢'}
	},
	{
		path: 'res/zh1/yw/detail',
		component: () => import('@/pages/ctt/res/zh1/detail'),
		meta:{ title: '幢业务详情',cttBar: true}
	},
	{
		path: 'res/zh1/detail',
		component: () => import('@/pages/ctt/res/zh1/detail'),
		meta:{ title: '幢详情',cttBar: true}
	},
	{
		path: 'res/zh1/split',
		component: () => import('@/pages/ctt/res/zh1/split'),
		meta:{ title: '幢拆分详情',cttBar: true}
	},
	{
		path: 'res/zh1/merge',
		component: () => import('@/pages/ctt/res/zh1/merge'),
		meta:{ title: '幢合并详情',cttBar: true}
	},
	{
		path: 'res/zh1/change',
		component: () => import('@/pages/ctt/res/zh1/change'),
		meta:{ title: '幢变更详情',cttBar: true}
	},
    {
	 	path: 'res/c1/list',
	 	component: () => import('@/pages/ctt/res/c1/list'),
	 	meta:{ title: '层'}
	},
	{
		path: 'res/c1/yw/detail',
		component: () => import('@/pages/ctt/res/c1/detail'),
		meta:{ title: '层业务详情',cttBar: true}
	},
	{
		path: 'res/c1/detail',
		component: () => import('@/pages/ctt/res/c1/detail'),
		meta:{ title: '层详情',cttBar: true}
	},
	{
		path: 'res/c1/change',
		name: 'ctt-res-c1-xx',
		component: () => import('@/pages/ctt/res/c1/change'),
		meta:{ title: '层变更详情',cttBar: true}
	},
	{
		path: 'res/c1/split',
		name: 'ctt-res-c1-xx',
		component: () => import('@/pages/ctt/res/c1/split'),
		meta:{ title: '层拆分详情',cttBar: true}
	},
	{
		path: 'res/c1/merge',
		name: 'ctt-res-c1-merge',
		component: () => import('@/pages/ctt/res/c1/merge'),
		meta:{ title: '层合并详情',cttBar: true}
	},
	{
		path: 'res/h/list',
		component: () => import('@/pages/ctt/res/h/list'),
		meta:{ title: '户'}
	},
	{
		path: 'res/h/change',
		name: 'ctt-res-h-xx',
		component: () => import('@/pages/ctt/res/h/change'),
		meta:{ title: '户变更详情',cttBar: true}
	},
	{
		path: 'res/h/yw/detail',
		name: 'ctt-res-h-yw-detail',
		component: () => import('@/pages/ctt/res/h/detail'),
		meta:{ title: '户业务详情',cttBar: true}
	},
	{
		path: 'res/h/split',
		name: 'ctt-res-h-xx',
		component: () => import('@/pages/ctt/res/h/split'),
		meta:{ title: '户拆分详情',cttBar: true}
	},
	{
		path: 'res/h/merge',
		name: 'ctt-res-h-merge',
		component: () => import('@/pages/ctt/res/h/merge'),
		meta:{ title: '户合并详情',cttBar: true}
	},
	{
		path: 'res/h/detail',
		name: 'ctt-res-h-detail',
		component: () => import('@/pages/ctt/res/h/detail'),
		meta:{ title: '户详情',cttBar: true}
	},
	{
		path: 'res/qzx/list',
		component: () => import('@/pages/ctt/res/qzx/list'),
		meta:{ title: '期转现'}
	},
	{
		path: 'res/qzx/qzxDetail',
		component: () => import('@/pages/ctt/res/qzx/qzxDetail'),
		meta:{ title: '期转现-详细'}
	},
	{
		path: 'res/dw/list',
		component: () => import('@/pages/ctt/res/dw/list'),
		meta:{ title: '单位'}
	},
	{
		path: 'res/dw/change',
		component: () => import('@/pages/ctt/res/dw/change'),
		meta:{ title: '单位'}
	},
	{
	 	path: 'res/ndw/list',
	 	component: () => import('@/pages/ctt/res/ndw/list'),
	 	meta:{ title: '单位'}
	},
	{
		path: 'res/ndw/yw/detail',
		component: () => import('@/pages/ctt/res/ndw/detail'),
		meta:{ title: '单位业务详情',cttBar: true}
	},
	{
		path: 'res/ndw/detail',
		component: () => import('@/pages/ctt/res/ndw/detail'),
		meta:{ title: '单位详情',cttBar: true}
	},
	{
		path: 'res/gr/list',
		component: () => import('@/pages/ctt/res/gr/list'),
		meta:{ title: '个人'}
	},
	{
		path: 'res/gr/yw/detail',
		name: 'ctt-res-gr-yw-detail',
		component: () => import('@/pages/ctt/res/gr/detail'),
		meta:{ title: '个人业务详情',cttBar: true}
	},
	// {
	// 	path: 'res/gr/change',
	// 	name: 'ctt-res-gr-change',
	// 	component: () => import('@/pages/ctt/res/gr/change'),
	// 	meta:{ title: '个人变更详情',cttBar: true}
	// },
]
