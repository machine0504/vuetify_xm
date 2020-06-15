export default [
    {
        path: '/login',
        name: 'login',
        component: () => import('../pages/login/login'),
    },
    {
        path: '/forgetPassworld',
        name: 'forgetPassworld',
        component: () => import('../pages/login/forgetPassworld')
    }
]
