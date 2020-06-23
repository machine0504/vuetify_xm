export default {
	namespaced: true,
	state: {
		target: {},
		origins: [],
	},
	actions: {},
	mutations: {
	    setTarget(state, val) {
	        state.target = val
	    },
	    clearTarget(state){
	        state.target = {}
	    },
		setOrigins(state, val) {
		    state.origins = val
		},
		clearOrigins(state){
		    state.origins = []
		}
	}
}