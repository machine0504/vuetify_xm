/*eslint-disable*/
import Confirm from './confirm'
export default {
  install(Vue) {
    let ConfirmObj = Vue.extend(Confirm)
    let ConfirmInit = new ConfirmObj().$mount()
    document.body.appendChild(ConfirmInit.$el)
    Vue.prototype.$confirm = (msg, btns) => {
      console.log(msg, btns)
      ConfirmInit.msg = msg
      if (btns && btns.length > 0) {
        ConfirmInit.btns = btns
      }
      ConfirmInit.isShow = true
    }
  }
}


