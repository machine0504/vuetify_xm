import Vue from 'vue'
import Vuex from 'vuex'
import login from './modules/login'
import tabload from './modules/tabload'
import CTTBar from './modules/ctt-bar'
import CTTYw from './modules/ctt-yw'
Vue.use(Vuex)

export default new Vuex.Store({
	modules:{
		login,tabload,CTTBar,CTTYw
	}
})
