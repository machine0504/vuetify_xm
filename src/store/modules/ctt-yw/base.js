//目前用于界面之间跳转传递参数对象
export default {
	namespaced: true,
	state: {
		obj: {},
		array: [],
	},
	actions: {},
	mutations: {
	    setObj(state, val) {
	        state.obj = val
	    },
	    clearObj(state){
	        state.obj = {}
	    },
		setArray(state, val) {
		    state.array = val
		},
		clearArray(state){
		    state.array = []
		}
	}
}