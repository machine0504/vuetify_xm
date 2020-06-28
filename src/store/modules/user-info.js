const storage = window.localStorage||localStorage;
const session = window.sessionStorage || sessionStorage;

const state = {
	token: '',
	grqch: '',
	zjhm: '',
	lxdh: '',
	dwinfo:[]
	
}

const getters = {
	get(state) {
		state.dwinfo = JSON.parse(session.getItem('_dwinfo'));
		return state;
	}
}

const mutations = {
	set(state, data) {
		state.token = storage.getItem('isToken')?storage.getItem('isToken'):'';
		state.grqch = data.userinfo.grqch;
		state.zjhm = data.userinfo.zjhm;
		state.lxdh = data.userinfo.lxdh;
		state.dwinfo = data.dwinfo;
		if(data.dwinfo){
			session.setItem('_dwinfo', JSON.stringify(data.dwinfo))
		}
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
