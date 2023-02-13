/*eslint-disable*/
import Confirm from './confirm'
export default{
    install(Vue){
        let ConfirmObj = Vue.extend(Confirm)
        Vue.prototype.$confirm = (msg, btns,config) => {
          let ConfirmInit = new ConfirmObj().$mount(document.createElement('div'))
          document.body.appendChild(ConfirmInit.$el)
          ConfirmInit.msg=msg;
          ConfirmInit.config=config;
          if(btns&&btns.length>0){
            ConfirmInit.btns=btns
          }
					ConfirmInit.isShow=true
        }
    }
}



