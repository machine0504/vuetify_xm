export default {
	namespaced: true,
	state: {
		djq : {},
        djzq:{}
	},
	actions: {},
	mutations: {
	    setDjq(state, val) {
	        state.djq = val
	    },
	    setDjzq(state,val){
	        state.djzq = val
	    }
	},
    getters:{
	    getDjq(state){
	        return state.djq
        },
        getDjzq(state){
            return state.djzq
        }
    }
}
