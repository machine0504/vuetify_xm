import {FormItems} from './detail-cfg'

let Split = {
    FormItems,
    pageBtns(){
        //判断显示的按钮 注销/保存
        return [{
            text: '保存',
            click: ($vue) => {
            }
        }]
    },
    navBtns:[
        {
            text:'合并前',
            icon:'mdi-text-box-multiple',
            show(){

            },
            click($vue){

            }
        },
        {
            text:'合并后',
            icon:'mdi-text-box',
            show: true,
            click($vue){

            }
        }
    ]
}

let component = () => import('../views/Split')

export default {
    /*注册组件*/
    component: {
        Split: component,
    },

    /*注册页面配置*/
    data:{
        Split
    },

}
