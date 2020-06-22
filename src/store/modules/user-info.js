
const state = {
	token: '',
	grqch: '',
	zjhm: '',
	lxdh: '',
	roles:'30',//30 消费  26 银行操作员 11预审工作人员
	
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
		state.roles = data.roles?data.roles:'30';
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
