import isapp from '../common/isapp'
export default [{
    path:'/register',
    name:'register',
    component:()=>import('../pages/register/index'),
    meta: {
        keepAlive: isapp()
    }
},{
    path:'/unitregister',
    name:'unitregister',
    component:()=>import('../pages/unitregister/index'), 
    // meta: {
    //     keepAlive: true
    // }
},
{
    path:'/unitfr',
    name:'unitfr',
    component:()=>import('../pages/unitfr/index'), 
},{
    path:'/registerFace',
    name:'registerFace',
    component:()=>import('../pages/register/face/index.vue'),
},{
    path:'/agreement',
    name:'agreement',
    component:()=>import('../pages/register/components/agreement'),
}
]