//意见反馈路由
export default [
    {
        path: '/advice',
        name: 'advice',
        component: () => import('@/pages/ctt/advice/advice'),
        meta:{ title: '意见反馈',cttBar: true}
    },
    {
        path: '/adviceList',
        name: 'adviceList',
        component: () => import('@/pages/ctt/advice/adviceList'),
    },
]
