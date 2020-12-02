//半天报路由
export default [
    {
        path: '/btb',
        name: 'btb',
        component: () => import('@/pages/halfdayNews/addHalfdayNews'),
        meta:{ title: '半天报',cttBar: true}
    },
    {
        path: '/btblist',
        name: 'btblist',
        component: () => import('@/pages/halfdayNews/btbList'),
    },
]
