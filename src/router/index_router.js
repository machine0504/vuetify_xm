export default [{
    path: '/index',
    name: 'index',
    component: () => import('../pages/home/home'),
},{
    path: '/upload',
    name: 'upload',
    component: () => import('../pages/upload/index'),
},{
    path: '/carmer',
    name: 'carmer',
    component: () => import('../pages/carmer/index'),
}
]