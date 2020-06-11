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
                meta:{ title: 'Home',cttBar: true}
            },
            {
                path: 'register', //访问地址 /ctt/register
                name: 'ctt-register',
                component: () => import('../pages/ctt/registerDemo'),
                meta:{ title: '注册',cttBar: true}
            },
			{
				path: '/ctt/zd/zdxj/zdxj',
				name: 'ctt-zd-zdxj-zdxj',
				component: () => import('../pages/ctt/zd/zdxj/zdxj'),
				meta:{ title: '宗地新建',cttBar: true}
			},
			{
				path: '/ctt/zd/zdhb/zdList',
				name: 'ctt-zd-zdhb-zdList',
				component: () => import('../pages/ctt/zd/zdhb/zdList'),
				meta:{ title: '宗地列表',cttBar: true}
			},
			{
				path: '/ctt/zd/zdhb/zdxx',
				name: 'ctt-zd-zdhb-zdxx',
				component: () => import('../pages/ctt/zd/zdhb/zdxx'),
				meta:{ title: '宗地详细',cttBar: true}
			},
			{
				path: '/ctt/zd/zdhb/zdhb',
				name: 'ctt-zd-zdhb-zdhb',
				component: () => import('../pages/ctt/zd/zdhb/zdhb'),
				meta:{ title: '宗地合并',cttBar: true}
			},
			{
				path: 'sqdwxj',
				name: 'ctt-sqdwxj',
				component: () => import('../pages/ctt/dwgr/sqdw/xj'),
				meta:{ title: '申请单位新建',cttBar: true}
			},
        ]
    }
]
