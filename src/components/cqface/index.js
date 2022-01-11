/*eslint-disable*/
import cqface from './cqface'
export default{
    install(Vue){
        let cqfaceObj = Vue.extend(cqface)
        Vue.prototype.$cqface = (grInfo) => {
          if(!document.querySelector('.mask')){
            let cqfaceInit = new cqfaceObj().$mount(document.createElement('div'))
            document.body.appendChild(cqfaceInit.$el)
            cqfaceInit.isShow=true
            cqfaceInit.grInfo=grInfo
            return new Promise((resolve, reject)=>{
              window.addEventListener('cqface',function(e){
                if(e.data.rncResult){
                  resolve(e.data);
                }
                window.removeEventListener('cqface',()=>{},false);
              },false)
            })
          }
        }
    }
}