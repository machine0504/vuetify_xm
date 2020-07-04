import router from '../../router/router.js'
//消费者
const userRoles = () => {
    let userArrays = [
        {
            name: '买期房',
            show: true,
            fn: () => {
                router.push("list?ywxh=12223");
            },
        },
        {
            name: '退期房',
            show: true,
            fn: () => {

            }
        },
        {
            name: '买现房',
            show: true,
            fn: () => {

            }
        },
        {
            name: '退现房',
            show: true,
            fn: () => {

            }
        },
        {
            name: '期房按揭',
            show: true,
            fn: () => {

            }
        },
        {
            name: '期房按揭注销',
            show: true,
            fn: () => {

            }
        },
        {
            name: '现房抵押',
            show: true,
            fn: () => {

            }
        },
        {
            name: '现房抵押注销',
            show: true,
            fn: () => {

            }
        },
        {
            name: '现房最高额抵押',
            show: true,
            fn: () => {

            }
        },
        {
            name: '现房最高额抵押注销',
            show: true,
            fn: () => {

            }
        },
        {
            name: '存量房抵押',
            show: true,
            fn: () => {

            }
        },
        {
            name: '存量房抵押注销',
            show: true,
            fn: () => {

            }
        },
        {
            name: '存量房最高额抵押',
            show: true,
            fn: () => {

            }
        },
        {
            name: '存量房最高额抵押注销',
            show: true,
            fn: () => {

            }
        },
        {
            name: '现房承租',
            show: true,
            fn: () => {

            }
        },
        {
            name: '现房退租',
            show: true,
            fn: () => {

            }
        },
        {
            name: '买抵现房',
            show: true,
            fn: () => {
                router.push("list?ywxh=13122");
            }
        },
        {
            name: '退买抵现房',
            show: true,
            fn: () => {

            }
        },
        {
            name: '买抵期房',
            show: true,
            fn: () => {
                router.push("list?ywxh=13122");
            }
        },
        {
            name: '退买抵期房',
            show: true,
            fn: () => {

            }
        },
        {
            name: '转入抵现房',
            show: true,
            fn: () => {

            }
        },
        {
            name: '撤转入抵现房',
            show: true,
            fn: () => {

            }
        },
        {
            name: '存量房承租',
            show: true,
            fn: () => {

            }
        },
        {
            name: '存量房退租',
            show: true,
            fn: () => {

            }
        }
    ]
    return userArrays
}
//租主
const landlordRoles = () => {
    let landlordArrays = [
        {
            name: "期房变更",
            show: true,
            fn: () => {
                
            }
        },
        {
            name: "现房变更",
            show: true,
            fn: () => {
                
            }
        },
        {
            name: "存量房租赁",
            show: true,
            fn: () => {
                
            }
        },
        {
            name: "存量房承租",
            show: true,
            fn: () => {
                
            }
        },
        {
            name: "存量房退租",
            show: true,
            fn: () => {
                
            }
        }
    ]
    return landlordArrays
}
//测绘
const surveyRoles=()=>{
    let surveyArrays=[
        {
            name:'测绘成果备案新建',
            show:true,
            fn:()=>{

            }
        },
        {
            name:'测绘成果备案注销',
            show:true,
            fn:()=>{

            }
        }
    ]
    return surveyArrays
}
//法院
const lawRoles=()=>{
    let lawArrays=[
        {
            name:'期房限制',
            show:true,
            fn:()=>{

            }
        },
        {
            name:'期房限制注销',
            show:true,
            fn:()=>{
                
            }
        },
        {
            name:'现房限制',
            show:true,
            fn:()=>{
                
            }
        },
        {
            name:'现房限制注销',
            show:true,
            fn:()=>{
                
            }
        },
        {
            name:'存量房限制',
            show:true,
            fn:()=>{
                
            }
        },
        {
            name:'存量房限制注销',
            show:true,
            fn:()=>{
                
            }
        }
    ]
    return lawArrays
}
//权籍调查
const titleRoles=()=>{
    let titleArrays=[
        {
            name:'权籍调查成果备案新建',
            show:true,
            fn:()=>{

            }
        },
        {
            name:'权籍调查成果备案注销',
            show:true,
            fn:()=>{
                
            }
        }
    ]
    return titleArrays
}
//存量房主
const homeRoles=()=>{
    let homeArrays=[
        {
            name:'转出存量房',
            show:true,
            fn:()=>{

            }
        },
        {
            name:'撤转出存量房',
            show:true,
            fn:()=>{

            }
        },
        {
            name:'存量房转移',
            show:true,
            fn:()=>{

            }
        },
    ]
    return homeArrays
}
export {
    userRoles,landlordRoles,surveyRoles,lawRoles,titleRoles,homeRoles
}
