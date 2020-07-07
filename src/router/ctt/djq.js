export default [
    {
        path: 'djq/list',
        name: 'ctt-djq-list',
        component: () => import('@/pages/ctt/ziyuan/djq'),
        meta:{ title: '地籍区列表',cttBar: true}
    },
    {
        path: 'djq/zq-list',
        name: 'ctt-djzq-list',
        component: () => import('@/pages/ctt/djq/djzq'),
        meta:{ title: '地籍子区列表',cttBar: true}
    }
]
