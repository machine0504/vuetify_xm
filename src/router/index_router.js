export default [{
    path: '/index',
    name: 'index',
    component: () => import('../pages/home/home.vue'),
},
{
    path: '/filecard',
    name: 'filecard',
    component: () => import('../pages/home/filecard'), 
},
{
    path: '/help/list',
    name: 'helplist',
    component: () => import('../pages/home/help'), 
},
{
    path: '/help/img',
    name: 'helpimg',
    component: () => import('../pages/home/helpimg'), 
},
{
    path: '/qianming',
    name: 'qianming',
    component: () => import('../components/qianming/index'), 
},
//签章
{
    path: '/qzsign',
    name: 'qzsign',
    component: () => import('../pages/qzsign/index'), 
},
//资源管理
{
    path: '/resource/identify',
    name: 'identify',
    component: () => import('../pages/resource/identify'), 
},
{
    path: '/resource/relation',
    name: 'relation',
    component: () => import('../pages/resource/relation'), 
},
{
    path: '/resource/server',
    name: 'server',
    component: () => import('../pages/resource/server'), 
},
{
    path: '/resourcelist',
    name: 'list',
    component: () => import('../pages/resource/list'), 
},
{
    path: '/apitest',
    name: 'apiname',
    component: () => import('../pages/home/apitest'), 
},
{
    path: '/previewimg',
    name: 'previewimg',
    component: () => import('../pages/test/previewimg'), 
},
//问与答
{
    path: '/solveWord',
    name: 'solveWord',
    component: () => import('../pages/solveWord/index'), 
}
]