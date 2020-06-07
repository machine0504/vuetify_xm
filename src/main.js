import Vue from 'vue'
import App from './App.vue'
import vuetify from './plugins/vuetify';
import router from './router/router'
import 'url-search-params-polyfill' //让IE兼容new URLSearchParams()
import store from './store/index'

Vue.config.productionTip = false
import http from './common/http'
Vue.prototype.$http=http
//引入confirm组件
import confirm from './components/confirm/index'
Vue.use(confirm)

new Vue({
  vuetify,
  store,
  router,
  render: h => h(App)
}).$mount('#app')
