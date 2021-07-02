const tabload={
	show:true,
	SubarShow:true
}
const state={
	tabload
}
let modules={
	state,
	//可以执行异步操作
	actions:{

	},
	//同步操作
	mutations:{
		barShow(state,barShow){
			state.tabload={
				show:barShow
			}
		},
		SubarShow(state,SubarShow){
			state.SubarShow={
				SubarShow:SubarShow
			}
		}

    },
    //有时候我们需要从store中的state里派生出一些状态，列如列表过滤
    getters:{

	}
}
export default modules