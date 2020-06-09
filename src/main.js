
import Vue from 'vue'
import App from './App.vue'
import vuetify from './plugins/vuetify';
import router from './router/router'
import 'url-search-params-polyfill' //让IE兼容new URLSearchParams()
import store from './store/index'

Vue.config.productionTip = false
//http请求挂载
import http from './common/http'
Vue.prototype.$http=http
//终端判断挂载
import isSystem from './common/system'
Vue.prototype.$system=isSystem
//引入confirm组件
import confirm from './components/confirm/index'
Vue.use(confirm)
//引入loading组件
import loading from './components/nloading/index'
Vue.use(loading)
//引入alert组件
import alert from './components/alert/index'
Vue.use(alert)

//引入message组件
import Message from './components/Message'
Vue.use(Message)

// //引入loading组件
import Loading from './components/Loading'
Vue.use(Loading)

new Vue({
  vuetify,
  store,
  router,
  render: h => h(App)
}).$mount('#app')
