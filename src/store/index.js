import Vue from 'vue'
import Vuex from 'vuex'
import login from './modules/login'
import tabload from './modules/tabload'
import CTTBar from './modules/ctt-bar'
Vue.use(Vuex)

export default new Vuex.Store({
	// state,
	// //可以执行异步操作
	// actions:{

	// },
	// //同步操作
	// mutations:{
	// 	barShow(state,barShow){
	// 		state.tabload={
	// 			show:barShow
	// 		}
	// 	},
	// 	isLogin(state,isLogin){
	// 		state.isLogin={
	// 			login:isLogin
	// 		}
	// 		//localStorage['isLogin']=state.isLogin.login
	// 	}
    // },
    // //有时候我们需要从store中的state里派生出一些状态，列如列表过滤
    // getters:{

	// }
	modules:{
		login,tabload,CTTBar
	}
})
