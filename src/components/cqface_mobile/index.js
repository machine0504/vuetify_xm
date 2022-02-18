/*eslint-disable*/
import cqface from './cqface_mobile'
export default{
    install(Vue){
        let cqfaceObj = Vue.extend(cqface)
        Vue.prototype.$cqface_mobile = (href) => {
          if(!document.querySelector('.mask')){
            let cqfaceInit = new cqfaceObj().$mount(document.createElement('div'))
            document.body.appendChild(cqfaceInit.$el)
            cqfaceInit.isShow=true
            cqfaceInit.href=href
          }
        }
    }
}