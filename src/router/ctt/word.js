export default [
    {
        path: 'word/list',
        component: () => import('@/pages/ctt/word/list'),
        meta:{ title: '文档管理'}
    },
    {
        path: 'word/detail',
        component: () => import('@/pages/ctt/word/detail'),
        meta:{ title: '文档详情'}
    },
]
