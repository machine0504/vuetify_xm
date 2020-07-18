export default [
    {
        path: 'zy/:name/:page?',
        name: 'ctt-ziyuan-djq',
        component: () => import('@/pages/ctt/ziyuan/views'),
        meta:{ title: '资源',cttBar: true}
    }
]
