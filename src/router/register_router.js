
export default [
{
    path:'/register',
    name:'register',
    component:()=>import('../pages/register/new_register'),
    meta: {
        keepAlive: true
    }
},{
    path:'/unitregister',
    name:'unitregister',
    component:()=>import('../pages/unitregister/index'), 
    meta: {
        keepAlive: true
    }
},
{
    path:'/unitfr',
    name:'unitfr',
    component:()=>import('../pages/unitfr/index'), 
},
//法定代表人审核 ctt模式
{
    path:'/unitfr_ctt',
    name:'unitfr_ctt',
    component:()=>import('../pages/unitfr/index_ctt'), 
},{
    path:'/agreement',
    name:'agreement',
    component:()=>import('../pages/register/components/agreement'),
},
//非居民身份证注册审核
{
    path:'/gr/sh_register',
    name:'sh_register',
    component:()=>import('../pages/register/gr/shlist'),
}
]