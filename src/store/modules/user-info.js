const storage = window.localStorage||localStorage;
const session = window.sessionStorage || sessionStorage;

const state = {
	token: '',
	grqch: '',
	zjhm: '',
	lxdh: '',
	dwinfo:null
	
}

const getters = {
	get(state) {
		state.dwinfo = JSON.parse(session.getItem('_dwinfo'));
		state.token = storage.getItem('isToken');
		state.grqch = JSON.parse(session.getItem('_userinfo')).grqch;
		state.zjhm = JSON.parse(session.getItem('_userinfo')).zjhm;
		state.lxdh = JSON.parse(session.getItem('_userinfo')).lxdh;
		return state;
	}
}

const mutations = {
	set(state, data) {
		state.token = storage.getItem('isToken')?storage.getItem('isToken'):'';
		state.dwinfo = data.dwinfo;
		state.userinfo = data.userinfo;
		if(data.dwinfo){
			session.setItem('_dwinfo', JSON.stringify(data.dwinfo))
		}
		if(data.userinfo){
			session.setItem('_userinfo', JSON.stringify(data.userinfo))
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
