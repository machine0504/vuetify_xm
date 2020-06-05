import Vue from 'vue'
import App from './App.vue'
import vuetify from './plugins/vuetify';
import router from './router'
import 'url-search-params-polyfill' //让IE兼容new URLSearchParams()
import store from './store/index'
Vue.config.productionTip = false

import Confirm from './components/confirm/confirm.vue'
let ConfirmObj = Vue.extend(Confirm)
Vue.prototype.$confirm = (msg, btns) => {
  console.log(msg, btns)
  let ConfirmInit = new ConfirmObj().$mount(document.createElement('div'))
  document.body.appendChild(ConfirmInit.$el)
  ConfirmInit.msg=msg
  if(btns&&btns.length>0){
    ConfirmInit.btns=btns
  }
}
Vue.component('my-confirm', Confirm)

new Vue({
  vuetify,
  store,
  router,
  render: h => h(App)
}).$mount('#app')
