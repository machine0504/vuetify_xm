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
		path: 'res/zh1/fklist',
		component: () => import('@/pages/ctt/res/zh1/fklist'),
		meta:{ title: '幢反馈'}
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
		path: 'res/jsxm/list',
		component: () => import('@/pages/ctt/res/jsxm/list'),
		meta:{ title: '建设项目'}
	},
	{
		path: 'res/jsxm/fklist',
		component: () => import('@/pages/ctt/res/jsxm/fklist'),
		meta:{ title: '建设项目反馈'}
	},
	{
		path: 'res/jsxm/yw/detail',
		component: () => import('@/pages/ctt/res/jsxm/detail'),
		meta:{ title: '建设项目业务详情',cttBar: true}
	},
	{
		path: 'res/jsxm/detail',
		component: () => import('@/pages/ctt/res/jsxm/detail'),
		meta:{ title: '建设项目详情',cttBar: true}
	},
	{
		path: 'res/jsxm/split',
		component: () => import('@/pages/ctt/res/jsxm/split'),
		meta:{ title: '建设项目拆分详情',cttBar: true}
	},
	{
		path: 'res/jsxm/merge',
		component: () => import('@/pages/ctt/res/jsxm/merge'),
		meta:{ title: '建设项目合并详情',cttBar: true}
	},
	{
		path: 'res/jsxm/change',
		component: () => import('@/pages/ctt/res/jsxm/change'),
		meta:{ title: '建设项目变更详情',cttBar: true}
	},
	{
		path: 'res/lpb/lpb',
		component: () => import('@/pages/ctt/res/lpb/lpb'),
		meta:{ title: '楼盘表',cttBar: true}
	},
	{
		path: 'res/lpb/fwywdetail',
		component: () => import('@/pages/ctt/res/lpb/fwywdetail'),
		meta:{ title: '房屋及其业务历史',cttBar: true}
	},
    {
	 	path: 'res/c1/list',
	 	component: () => import('@/pages/ctt/res/c1/list'),
	},
	{
		path: 'res/c1/yw/detail',
		component: () => import('@/pages/ctt/res/c1/detail'),
	},
	{
		path: 'res/c1/detail',
		component: () => import('@/pages/ctt/res/c1/detail'),
	},
	{
		path: 'res/c1/change',
		name: 'ctt-res-c1-change',
		component: () => import('@/pages/ctt/res/c1/change'),
		meta:{ title: '层变更详情',cttBar: true}
	},
	{
		path: 'res/c1/split',
		name: 'ctt-res-c1-split',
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
		name: 'ctt-res-h-change',
		component: () => import('@/pages/ctt/res/h/change'),
		meta:{ title: '户变更详情',cttBar: true}
	},
	{
		path: 'res/h/changeMultiple',
		name: 'ctt-res-h-changeMultiple',
		component: () => import('@/pages/ctt/res/h/changeMultiple'),
		meta:{ title: '户变更详情多选',cttBar: true}
	},
	{
		path: 'res/h/yw/detail',
		name: 'ctt-res-h-yw-detail',
		component: () => import('@/pages/ctt/res/h/detail'),
		meta:{ title: '户业务详情',cttBar: true}
	},
	{
		path: 'res/h/split',
		name: 'ctt-res-h-split',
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
		path: 'res/dw/cancel',
		component: () => import('@/pages/ctt/res/dw/detail'),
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
		path: 'res/ndw/change',
		component: () => import('@/pages/ctt/res/ndw/change'),
		meta:{ title: '单位变更详情',cttBar: true}
	},
	{
		path: 'res/ndw/split',
		component: () => import('@/pages/ctt/res/ndw/split'),
		meta:{ title: '单位拆分详情',cttBar: true}
	},
	{
		path: 'res/ndw/merge',
		component: () => import('@/pages/ctt/res/ndw/merge'),
		meta:{ title: '单位合并详情',cttBar: true}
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
	{
		path: 'res/gr/change',
		name: 'ctt-res-gr-change',
		component: () => import('@/pages/ctt/res/gr/change'),
		meta:{ title: '个人变更详情',cttBar: true}
	},
    //地籍区
    {
        path: 'res/djq/list',
        component: () => import('@/pages/ctt/res/djq/list'),
        meta:{ title: '地籍区'}
    },
    {
        path: 'res/djq/yw/detail',
        name: 'ctt-res-djq-yw-detail',
        component: () => import('@/pages/ctt/res/djq/detail'),
        meta:{ title: '地籍区业务详情',cttBar: true}
    },
    {
        path: 'res/djq/change',
        name: 'ctt-res-djq-change',
        component: () => import('@/pages/ctt/res/djq/change'),
        meta:{ title: '地籍区变更详情',cttBar: true}
    },
    {
        path: 'res/djq/split',
        name: 'ctt-res-djq-split',
        component: () => import('@/pages/ctt/res/djq/split'),
        meta:{ title: '地籍区拆分详情',cttBar: true}
    },
    {
        path: 'res/djq/merge',
        name: 'ctt-res-djq-merge',
        component: () => import('@/pages/ctt/res/djq/merge'),
        meta:{ title: '地籍区合并详情',cttBar: true}
    },
    //地籍子区
    {
        path: 'res/djzq/list',
        component: () => import('@/pages/ctt/res/djzq/list'),
        meta:{ title: '地籍子区'}
    },
    {
        path: 'res/djzq/yw/detail',
        name: 'ctt-res-djzq-yw-detail',
        component: () => import('@/pages/ctt/res/djzq/detail'),
        meta:{ title: '地籍子区业务详情',cttBar: true}
    },
    {
        path: 'res/djzq/change',
        name: 'ctt-res-djzq-change',
        component: () => import('@/pages/ctt/res/djzq/change'),
        meta:{ title: '地籍子区变更详情',cttBar: true}
    },
    {
        path: 'res/djzq/split',
        name: 'ctt-res-djzq-split',
        component: () => import('@/pages/ctt/res/djzq/split'),
        meta:{ title: '地籍子区拆分详情',cttBar: true}
    },
    {
        path: 'res/djzq/merge',
        name: 'ctt-res-djzq-merge',
        component: () => import('@/pages/ctt/res/djzq/merge'),
        meta:{ title: '地籍子区合并详情',cttBar: true}
    },
	
	{
	    path: 'res/fklist',
	    name: 'ctt-res-fklist',
	    component: () => import('@/pages/ctt/res/fklist'),
	    meta:{ title: '资源反馈',cttBar: true}
	},
	{
		path: 'res/xzqhfk/fklist',
		name: 'ctt-res-xzqhfk-fklist',
		component: () => import('@/pages/ctt/res/xzqhfk/fklist'),
		meta:{ title: '行政区划反馈'}
	},
	{
	    path: 'res/xzqhfk/detail',
	    name: 'ctt-res-xzqhfk-detail',
	    component: () => import('@/pages/ctt/res/xzqhfk/detail'),
	    meta:{ title: '行政区划详情',cttBar: true}
	},
]
