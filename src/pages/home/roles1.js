import router from '../../router/router.js'
//消费者
const userRoles=()=>{
let userArrays=[
    {
        name:'买期房',
        show:true,
        fn:()=>{
            router.push("list?ywxh=12223");
        }
    },
    {
        name:'退期房',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'期房按揭',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'期房按揭注销',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'期房承租',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'期房退租',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'买抵期房',
        show:true,
        fn:()=>{
            router.push("list?ywxh=13122");
        }
    },
    {
        name:'退买抵期房',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'买现房',
        show:true,
        fn:()=>{
            router.push("list?ywxh=13483");
        }
    },
    {
        name:'退现房',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'转入存量房',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'撤转入存量房',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'现房抵押',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'现房抵押注销',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'存量房抵押',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'存量房抵押注销',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'现房承租',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'现房退租',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'存量房承租',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'存量房退租',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'买抵现房',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'退买抵现房',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'转入抵现房',
        show:true,
        fn:()=>{

        }
    },
    {
        name:'撤转入抵现房',
        show:true,
        fn:()=>{

        }
    },
  ]   
  return userArrays
}
export{
    userRoles
}