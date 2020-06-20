// ctt路由
export default [
    {
        path: '/ctt',
        name: 'ctt',
        component: () => import('../pages/ctt'),
        children:[
            {
                path: '/',
                name: 'ctt-register',
                component: () => import('../pages/ctt/home'),
                meta:{ title: '云TT',cttBar: true}
            },
            {
                path: 'register', //访问地址 /ctt/register
                name: 'ctt-register',
                component: () => import('../pages/ctt/registerDemo'),
                meta:{ title: '注册',cttBar: true}
            },
			{
				path: 'zdxj/xj',
				name: 'ctt-zdxj-xj',
				component: () => import('../pages/ctt/zd/zdxj/zdxj'),
				meta:{ title: '宗地新建',cttBar: true}
			},
			{
				path: 'zdhb/list',
				name: 'ctt-zdhb-list',
				component: () => import('../pages/ctt/zd/zdhb/zdList'),
				meta:{ title: '宗地列表',cttBar: true}
			},
			{
				path: 'zdhb/xx',
				name: 'ctt-zdhb-zdxx',
				component: () => import('../pages/ctt/zd/zdhb/zdxx'),
				meta:{ title: '宗地详细',cttBar: true}
			},
			{
				path: 'zdhb/hb',
				name: 'ctt-zdhb-zdhb',
				component: () => import('../pages/ctt/zd/zdhb/zdhb'),
				meta:{ title: '宗地合并',cttBar: true}
			},
			{
				path: 'sqdw/xj',
				name: 'ctt-sqdwxj',
				component: () => import('../pages/ctt/dwgr/sqdw/xj'),
				meta:{ title: '单位新建',cttBar: true}
			},
			{
				path: 'sqgr/xj',
				name: 'ctt-sqgrxj',
				component: () => import('../pages/ctt/dwgr/sqgr/xj'),
				meta:{ title: '个人新建',cttBar: true}
			},
			{
				path: 'zhxj/xj',
				name: 'ctt-zhxj-xj',
				component: () => import('../pages/ctt/zh/zhxj/xj'),
				meta:{ title: '幢新建',cttBar: true}
			},
			{
				path: 'zh/zhList',
				name: 'ctt-zh-zhList',
				component: () => import('../pages/ctt/zh/zhList'),
				meta:{ title: '幢列表',cttBar: true}
			},
			{
				path: 'zh/zhxx',
				name: 'ctt-zh-zhxx',
				component: () => import('../pages/ctt/zh/zhxx'),
				meta:{ title: '幢详情',cttBar: true}
			},
			{
				path: 'zh/split',
				name: 'ctt-zh',
				component: () => import('../pages/ctt/zh/split'),
				meta:{ title: '幢拆分',cttBar: true}
			},
			{
				path: 'hu/add',
				name: 'ctt-hu-add',
				component: () => import('../pages/ctt/hu/add'),
				meta:{ title: '户新建',cttBar: true}
			},
			{
				path: 'sqdw',
				name: 'ctt-sqdw',
				component: () => import('../pages/ctt/dwgr/sqdw/sqdw'),
				meta:{ title: '单位',cttBar: true}
			},
			{
				path: 'sqdw/detail',
				name: 'ctt-sqdw',
				component: () => import('../pages/ctt/dwgr/sqdw/detail'),
				meta:{ title: '单位详情',cttBar: true}
			},
			{
				path: 'sqdw/split',
				name: 'ctt-sqdw',
				component: () => import('../pages/ctt/dwgr/sqdw/split'),
				meta:{ title: '单位拆分',cttBar: true}
			},
			{
				path: 'sqgr',
				name: 'ctt-sqgr',
				component: () => import('../pages/ctt/dwgr/sqgr/sqgr'),
				meta:{ title: '个人',cttBar: true}
			},
			{
				path: 'sqgr/detail',
				name: '',
				component: () => import('../pages/ctt/dwgr/sqgr/detail'),
				meta:{ title: '个人详情',cttBar: true}
			},
			{
				path: 'hu/list',
				name: 'ctt-hu-list',
				component: () => import('../pages/ctt/hu//list'),
				meta:{ title: '户列表',cttBar: true}
			},
			{
				path: 'hu/detail',
				name: 'ctt-hu-detail',
				component: () => import('../pages/ctt/hu/detail'),
				meta:{ title: '户详情',cttBar: true}
			},
			{
				path: 'hu/split',
				name: 'ctt-hu-split',
				component: () => import('../pages/ctt/hu/split'),
				meta:{ title: '户拆分',cttBar: true}
			},
			{
				path: 'hu/merge',
				name: 'ctt-hu-merge',
				component: () => import('../pages/ctt/hu/merge'),
				meta:{ title: '户合并',cttBar: true}
			},
            {
                path: 'ht/xf',
                name: 'ctt-xfht',
                component: () => import('../pages/ctt/ht/xf'),
                meta:{ title: '商品房买卖合同',cttBar: true}
            },
            {
                path: 'ht/qf',
                name: 'ctt-qfht',
                component: () => import('../pages/ctt/ht/qf'),
                meta:{ title: '商品房买卖合同(预售)',cttBar: true}
            },
            {
                path: 'ht/preview',
                name: 'ctt-ht-preview',
                component: () => import('../pages/ctt/ht/preview'),
                meta:{ title: '合同预览',cttBar: true}
            },
            {
                path: 'ht/clfzxjy',
                name: 'ctt-ht-clfzxjy',
                component: () => import('../pages/ctt/ht/clfwqzxjy'),
                meta:{ title: '存量房买卖合同',cttBar: true}
            },
            {
                path: 'public/lpb',
                name: 'ctt-lpb',
                component: () => import('../pages/ctt/public/lpb'),
                meta:{ title: '楼盘表',cttBar: true}
            },
            {
                path: 'yw/clfwqba',
                name: 'ctt-clfwqba',
                component: () => import('../pages/ctt/yw/clfwqba/clfwqba'),
                meta:{ title: 'XX业务',cttBar: true}
            },
			{
			    path: 'clfwqba/detail',
			    name: 'ctt-clfwqba-detail',
			    component: () => import('../pages/ctt/yw/clfwqba/detail'),
			    meta:{ title: 'XX详情',cttBar: true}
			}
        ]
    }
]
