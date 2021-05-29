export default [
    {
        path: '/login',
        name: 'login',
        component: () => import('../pages/login/login'),
    },
    {
		path: '/govlogin',
		name: 'govlogin',
		component: () => import('@/pages/thirdLogin/third-login-gov-pc')
	},
    {
		path: '/govlogintext',
		name: 'govlogintext',
		component: () => import('@/pages/thirdLogin/third-login-text-pc')
	},
    {
        path: '/forgetPassworld',
        name: 'forgetPassworld',
        component: () => import('../pages/login/forgetPassworld')
    }, {
        path: '/checking',
        name: 'checking',
        component: () => import('../pages/login/checking')
    }, {
        path: '/finger',
        name: 'finger',
        component: () => import('../pages/login/finger')
    },{
        path: '/xxuploads',
        name: 'xxuploads',
        component: () => import('../pages/xxuploads/index')
    },{
        path: '/staff/qianzi',
        name: 'qianzi',
        component: () => import('../pages/staff/components/qianzi')
    },{
        path: '/websocket',
        name: 'websocket',
        component: () => import('../pages/websocket/index')
    },{
        path: '/cardOCR',
        name: 'cardOCR',
        component: () => import('../pages/websocket/cardOCR')
    }
]
