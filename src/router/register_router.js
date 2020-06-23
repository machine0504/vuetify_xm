export default [{
    path:'/register',
    name:'register',
    component:()=>import('../pages/register/index'),
},{
    path:'/unitregister',
    name:'unitregister',
    component:()=>import('../pages/unitregister/index'), 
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