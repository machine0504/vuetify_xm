export default {
	namespaced: true,
	state: {
		zh : {}
	},
	actions: {},
	mutations: {
	    setZh(state, val) {
	        state.zh = val
	    },
	    clearZh(state){
	        state.zh = []
	    }
	}
}