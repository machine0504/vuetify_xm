/*eslint-disable*/
const isLogin={
    login:false
}
const state={
	isLogin
}
let modules={
    state,
	//可以执行异步操作
	actions:{

	},
	//同步操作
	mutations:{
		isLogin(state,isLogin){
			state.isLogin={
				login:isLogin
			}
		}
    },
    //有时候我们需要从store中的state里派生出一些状态，列如列表过滤
    getters:{

	}
}
export default modules