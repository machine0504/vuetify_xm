// ctt路由
export default [
    // {
    //     path: '/ctt/dwgr/sqdw/xj',
    //     name: 'sqdwxj',
    //     component: () => import('./pages/ctt/dwgr/sqdw/xj')
    // },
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
            }
        ]
    },
	{
		path: '/ctt/zd/zdxj/zdxj',
		name: '宗地新建',
		component: () => import('../pages/ctt/zd/zdxj/zdxj')
	}
]
