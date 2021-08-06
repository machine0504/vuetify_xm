/*eslint-disable*/
import sendCode from './sendCode'
export default{
    install(Vue){
        let sendCodeObj = Vue.extend(sendCode)
        Vue.prototype.$sendCode = () => {
          if(!document.querySelector('.mask')){
            let sendCodeInit = new sendCodeObj().$mount(document.createElement('div'))
            document.body.appendChild(sendCodeInit.$el)
            sendCodeInit.isShow=true
            return new Promise((resolve, reject)=>{
              window.addEventListener('code',function(e){
                if(e.data.code){
                  resolve(e.data.code);
                }
                window.removeEventListener('code',()=>{},false);
              },false)
            })
          }
        }
    }
}