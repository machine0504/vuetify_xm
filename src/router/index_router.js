export default [{
    path: '/index',
    name: 'index',
    component: () => import('../pages/home/home.vue'),
},
{
    path: '/filecard',
    name: 'filecard',
    component: () => import('../pages/home/filecard'), 
},{
    path: '/seodata',
    name: 'seodata',
    component: () => import('../pages/search/index'), 
},{
    path: '/seodata/apply',
    name: 'apply',
    component: () => import('../pages/search/apply'), 
},
{
    path: '/qianming',
    name: 'qianming',
    component: () => import('../components/qianming/index'), 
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
    path: '/resource/list',
    name: 'list',
    component: () => import('../pages/resource/list'), 
},
{
    path: '/apitest',
    name: 'apiname',
    component: () => import('../pages/home/apitest'), 
}
]