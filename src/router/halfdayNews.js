//半天报路由
export default [
    {
        path: '/btb',
        name: 'btb',
        component: () => import('@/pages/sloth/halfdayNews/addHalfdayNews'),
        meta:{ title: '半天报',cttBar: true}
    },
    {
        path: '/btblist',
        name: 'btblist',
        component: () => import('@/pages/sloth/halfdayNews/btbList'),
    },
    {
        path: '/btbdetail',
        name: 'btbdetail',
        component: () => import('@/pages/sloth/halfdayNews/btbdetail'),
    },
    {
        path: '/empty',
        name: 'empty',
        component: () => import('@/pages/sloth/halfdayNews/empty'),
    },
    {
        path: '/addhalfdayNews',
        name: 'addhalfdayNews',
        component: () => import('@/pages/sloth/halfdayNews/addHalfdayNews'),
    },
]
