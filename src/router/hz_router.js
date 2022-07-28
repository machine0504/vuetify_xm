//意见反馈路由
export default [
    {
        path: '/hzindex',
        name: 'hzindex',
        component: () => import('@/pages/hanzhong/hzindex'),
    },
    {
        path: '/hztable',
        name: 'hztable',
        component: () => import('@/pages/hanzhong/hztable'),
    },
    {
        path: '/hzdetail',
        name: 'hzdetail',
        component: () => import('@/pages/hanzhong/hzdetail'),
    },
]
