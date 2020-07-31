import  ht from './ctt/ht'
import djq from './ctt/djq'
import zy from './ctt/zy'
import res from './ctt/res'
// ctt路由
export default [
    {
        path: '/ctt',
        component: () => import('../pages/ctt'),
        children:[
            ...ht,
            ...djq,
			...zy,
			...res,
            {
                path: '/',
                name: 'ctt-index',
                component: () => import('../pages/ctt/home'),
                meta:{ title: '公共',cttBar: true}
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
                path: 'yw/pubyw',
                name: 'ctt-pubyw',
                component: () => import('../pages/ctt/yw/pubyw/pubyw'),
                meta:{ title: '业务列表',cttBar: true ,keepAlive: false}
            },
			{
			    path: 'yw/pubyw/process',
			    component: () => import('../pages/ctt/yw/pubyw/processCtt'),
			    meta:{ title: '业务进度',cttBar: true}
			},
        ]
    }
]
