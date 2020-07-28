export default [{
    path: '/index',
    name: 'index',
    component: () => import('../pages/home/home'),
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
}
]