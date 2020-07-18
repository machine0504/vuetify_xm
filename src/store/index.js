import Vue from 'vue'
import Vuex from 'vuex'
import login from './modules/login'
import tabload from './modules/tabload'
import CTTYw from './modules/ctt-yw'
import userInfo from './modules/user-info.js'
import appBar from './modules/app-bar.js'
import dicton from './modules/dicton'
Vue.use(Vuex)

export default new Vuex.Store({
	modules:{
		login,tabload,CTTYw,userInfo,appBar,dicton
	}
})
