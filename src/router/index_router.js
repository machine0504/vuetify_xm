export default [{
    path: '/index',
    name: 'index',
    component: () => import('../pages/home/home'),
},{
    path: '/upload',
    name: 'upload',
    component: () => import('../pages/upload/index'),
}
]