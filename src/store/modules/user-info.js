
const state = {
	token: '',
	grqch: '11',
	zjhm: '',
	lxdh: ''
}

const getters = {
	get(state) {
		return state;
	}
}

const mutations = {
	set(state, data) {
		state.token = data.token?data.token:'';
		state.grqch = data.grqch?data.grqch:'';
		state.zjhm = data.zjhm?data.zjhm:'';
		state.lxdh = data.lxdh?data.lxdh:'';
	}
}

const actions = {

}

export default {
	namespaced:true,
	state,
	getters,
	actions,
	mutations
}
