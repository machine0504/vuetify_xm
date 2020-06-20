export default [
    {
        path: 'djq/list',
        name: 'ctt-djq-list',
        component: () => import('@/pages/ctt/djq'),
        meta:{ title: '地籍区列表',cttBar: true}
    },
    {
        path: 'djq/detail',
        name: 'ctt-djq-detail',
        component: () => import('@/pages/ctt/djq/edit'),
        meta:{ title: '地籍区详情',cttBar: true}
    },
    {
        path: 'djq/create',
        name: 'ctt-djq-create',
        component: () => import('@/pages/ctt/djq/edit'),
        meta:{ title: '地籍区新建',cttBar: true}
    },
    {
        path: 'djq/zq-list',
        name: 'ctt-djzq-list',
        component: () => import('@/pages/ctt/djq/djzq'),
        meta:{ title: '地籍子区列表',cttBar: true}
    },
    {
        path: 'djq/zq-detail',
        name: 'ctt-djzq-list',
        component: () => import('@/pages/ctt/djq/djzq/edit'),
        meta:{ title: '地籍子区列表',cttBar: true}
    },
    {
        path: 'djq/zq-create',
        name: 'ctt-djzq-list',
        component: () => import('@/pages/ctt/djq/djzq/edit'),
        meta:{ title: '地籍子区列表',cttBar: true}
    }


]
