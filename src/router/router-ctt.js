import  ht from './ctt/ht'
import djq from './ctt/djq'
import zy from './ctt/zy'
// ctt路由
export default [
    {
        path: '/ctt',
        component: () => import('../pages/ctt'),
        children:[
            ...ht,
            ...djq,
			...zy,
            {
                path: '/',
                name: 'ctt-index',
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
				path: 'zd/xj',
				name: 'ctt-zd-xj',
				component: () => import('../pages/ctt/zd/xj'),
				meta:{ title: '宗地新建',cttBar: true}
			},
			{
				path: 'zd/list',
				name: 'ctt-zd-list',
				component: () => import('../pages/ctt/zd/list'),
				meta:{ title: '宗地列表',cttBar: true}
			},
			{
				path: 'zd/detail',
				name: 'ctt-zd-detail',
				component: () => import('../pages/ctt/zd/detail'),
				meta:{ title: '宗地详情',cttBar: true}
			},
			{
				path: 'zd/split',
				name: 'ctt-zd-split',
				component: () => import('../pages/ctt/zd/split'),
				meta:{ title: '宗地拆分',cttBar: true}
			},
			{
				path: 'zd/merge',
				name: 'ctt-zd-merge',
				component: () => import('../pages/ctt/zd/merge'),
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
				name: 'ctt-zh-split',
				component: () => import('../pages/ctt/zh/split'),
				meta:{ title: '幢拆分',cttBar: true}
			},
			{
				path: 'zh/merge',
				name: 'ctt-zh-merge',
				component: () => import('../pages/ctt/zh/merge'),
				meta:{ title: '幢合并',cttBar: true}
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
				name: 'ctt-sqdw-detail',
				component: () => import('../pages/ctt/dwgr/sqdw/detail'),
				meta:{ title: '单位详情',cttBar: true}
			},
			{
				path: 'sqdw/split',
				name: 'ctt-sqdw-split',
				component: () => import('../pages/ctt/dwgr/sqdw/split'),
				meta:{ title: '单位拆分',cttBar: true}
			},
			{
				path: 'sqdw/merge',
				name: 'ctt-sqdw-merge',
				component: () => import('../pages/ctt/dwgr/sqdw/merge'),
				meta:{ title: '单位合并',cttBar: true}
			},
			{
				path: 'sqgr',
				name: 'ctt-sqgr',
				component: () => import('../pages/ctt/dwgr/sqgr/sqgr'),
				meta:{ title: '个人',cttBar: true}
			},
			{
				path: 'sqgr/detail',
				name: 'ctt-sqgr-detail',
				component: () => import('../pages/ctt/dwgr/sqgr/detail'),
				meta:{ title: '个人详情',cttBar: true}
			},
			{
				path: 'c1/add',
				name: 'ctt-c1-add',
				component: () => import('../pages/ctt/c1/add'),
				meta:{ title: '层新建',cttBar: true}
			},
			{
				path: 'c1/detail',
				name: 'ctt-c1-detail',
				component: () => import('../pages/ctt/c1/detail'),
				meta:{ title: '层详情',cttBar: true}
			},
			{
				path: 'c1/list',
				name: 'ctt-c1-list',
				component: () => import('../pages/ctt/c1/list'),
				meta:{ title: '层列表',cttBar: true}
			},
			{
				path: 'c1/merge',
				name: 'ctt-c1-merge',
				component: () => import('../pages/ctt/c1/merge'),
				meta:{ title: '层合并',cttBar: true}
			},
			{
				path: 'c1/split',
				name: 'ctt-c1-split',
				component: () => import('../pages/ctt/c1/split'),
				meta:{ title: '层拆分',cttBar: true}
			},
			{
				path: 'hu/list',
				name: 'ctt-hu-list',
				component: () => import('../pages/ctt/hu/list'),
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
				path: 'xzqh/add',
				name: 'ctt-xzqh-add',
				component: () => import('../pages/ctt/xzqh/add'),
				meta:{ title: '行政区划新建',cttBar: true}
			},
			{
				path: 'xzqh/list',
				name: 'ctt-xzqh-list',
				component: () => import('../pages/ctt/xzqh/list'),
				meta:{ title: '行政区划',cttBar: true}
			},
			{
				path: 'xzqh/detail',
				name: 'ctt-xzqh-detail',
				component: () => import('../pages/ctt/xzqh/detail'),
				meta:{ title: '行政区划详情',cttBar: true}
			},
			{
				path: 'xzqh/merge',
				name: 'ctt-xzqh-merge',
				component: () => import('../pages/ctt/xzqh/merge'),
				meta:{ title: '行政区划合并',cttBar: true}
			},
			{
				path: 'xzqh/split',
				name: 'ctt-xzqh-split',
				component: () => import('../pages/ctt/xzqh/split'),
				meta:{ title: '行政区划拆分',cttBar: true}
			},
            {
                path: 'public/lpb',
                name: 'ctt-lpb',
                component: () => import('../pages/ctt/public/lpb'),
                meta:{ title: '楼盘表',cttBar: true}
            },
            {
                path: 'yw/pubyw',
                name: 'ctt-pubyw',
                component: () => import('../pages/ctt/yw/pubyw/pubyw'),
                meta:{ title: '业务列表',cttBar: true ,keepAlive: false}
            },
			{
			    path: 'pubyw/detail',
			    name: 'ctt-pubyw-detail',
			    component: () => import('../pages/ctt/yw/pubyw/detail'),
			    meta:{ title: '详细',cttBar: true}
			},
			{
			    path: 'zh/qzx',
			    name: 'ctt-zh-qzx',
			    component: () => import('../pages/ctt/zh/qzx'),
			    meta:{ title: '期转现',cttBar: true}
			},
			{
				path: 'ziyuan/zd/list',
				name: 'ctt-ziyuan-zd-list',
				component: () => import('../pages/ctt/ziyuan/zd/list'),
				meta:{ title: '宗地列表',cttBar: true}
			},
			{
				path: 'ziyuan/zd/detail',
				name: 'ctt-ziyuan-zd-detail',
				component: () => import('../pages/ctt/ziyuan/zd/detail'),
				meta:{ title: '宗地详情',cttBar: true}
			},
			{
				path: 'ziyuan/zd/merge',
				name: 'ctt-ziyuan-zd-merge',
				component: () => import('../pages/ctt/ziyuan/zd/merge'),
				meta:{ title: '宗地合并',cttBar: true}
			},
			{
				path: 'ziyuan/h/list',
				name: 'ctt-ziyuan-h-list',
				component: () => import('../pages/ctt/ziyuan/h/list'),
				meta:{ title: '户列表',cttBar: true}
			},
			{
				path: 'ziyuan/h/detail',
				name: 'ctt-ziyuan-h-detail',
				component: () => import('../pages/ctt/ziyuan/h/detail'),
				meta:{ title: '户详情',cttBar: true}
			},
			{
				path: 'ziyuan/dw',
				name: 'ctt-dw',
				component: () => import('../pages/ctt/ziyuan/dw/list'),
				meta:{ title: '单位列表',cttBar: true ,keepAlive: false}
			},
			{
				path: 'dw/detail',
				name: 'ctt-dw-detail',
				component: () => import('../pages/ctt/ziyuan/dw/detail'),
				meta:{ title: '单位详细',cttBar: true}
			},
			{
				path: 'ziyuan/zd/split',
				name: 'ctt-ziyuan-zd-split',
				component: () => import('../pages/ctt/ziyuan/zd/split'),
				meta:{ title: '宗地拆分',cttBar: true}
			},
			{
				path: 'ziyuan/qzx/xj/sq',
				component: () => import('../pages/ctt/ziyuan/qzx/xj/sq/zhList'),
				meta:{ title: '期转现新建申请',cttBar: true}
			},
			{
				path: 'ziyuan/qzx/xj/sq/zhDetail',
				component: () => import('../pages/ctt/ziyuan/qzx/xj/sq/zhDetail'),
				meta:{ title: '幢详细',cttBar: true}
			},
			{
				path: 'ziyuan/qzx/xj/sq/qzx',
				component: () => import('../pages/ctt/ziyuan/qzx/xj/sq/qzx'),
				meta:{ title: '期转现新建',cttBar: true}
			}
        ]
    }
]
