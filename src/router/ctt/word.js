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
	{
	    path: 'word/fklist',
	    component: () => import('@/pages/ctt/word/fklist'),
	    meta:{ title: '文档反馈'}
	},
	{
	    path: 'word/change',
	    component: () => import('@/pages/ctt/word/change'),
	    meta:{ title: '文档变更'}
	},
]
