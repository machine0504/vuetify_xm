export default {
	namespaced: true,
	state: {
		//宗地详情
		zd : {},
		//带合并宗地
		zdList : []
	},
	actions: {},
	mutations: {
	    setZd(state, val) {
	        state.zd = val
	    },
	    clearZd(state){
	        state.zd = {}
	    },
		setZdList(state, val) {
			state.zdList = val
		},
		clearZdList(state){
			state.zdList = []
		}
	}
}
