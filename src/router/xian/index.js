import djq from './djq'
// ctt路由
export default [
    {
        path: '/xian',
        component: () => import('../../pages/ctt'),
        children:[
            // ...djq,
            // {
            //     path: 'fccx',
            //     name: 'ctt-fccx',
            //     component: () => import('../pages/ctt/fccx'),
            //     meta:{ title: '房产查询',cttBar: true}
            // },
        ]
    }
]
