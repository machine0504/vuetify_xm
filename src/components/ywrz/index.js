/*eslint-disable*/
import Ywrz from './ywrz'
export default{
    install(Vue){
        let YwrzObj = Vue.extend(Ywrz)
        Vue.prototype.$ywrz = (msg) => {
          let YwrzInit = new YwrzObj().$mount(document.createElement('div'))
          document.body.appendChild(YwrzInit.$el)
          YwrzInit.msg=msg
        }
    }
}


