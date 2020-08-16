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
    path: '/resource',
    name: 'resource',
    component: () => import('../pages/resource/identify'), 
},
]