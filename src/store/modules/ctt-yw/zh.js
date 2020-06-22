export default {
	namespaced: true,
	state: {
		//幢详情
		zh : {},
		//带合并幢
		zhList : []
	},
	actions: {},
	mutations: {
	    setZh(state, val) {
	        state.zh = val
	    },
	    clearZh(state){
	        state.zh = {}
	    },
		setZhList(state, val) {
			state.zhList = val
		},
		clearZhList(state){
			state.zhList = []
		}
	}
}