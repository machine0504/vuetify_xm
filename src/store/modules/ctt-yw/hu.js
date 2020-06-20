export default {
	namespaced: true,
	state: {
		target: {}
	},
	actions: {},
	mutations: {
	    setTarget(state, val) {
	        state.target = val
	    },
	    clearTarget(state){
	        state.target = {}
	    }
	}
}