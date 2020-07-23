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
    path: '/search',
    name: 'search',
    component: () => import('../pages/home/search'), 
}
]