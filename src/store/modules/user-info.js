const storage = window.localStorage||localStorage;
const session = window.sessionStorage || sessionStorage;

const state = {
	token: '',
	grqch: '',
	zjhm: '',
	lxdh: '',
	grxh:'',
	dwinfo:null
	
}

const getters = {
	get(state) {
		state.dwinfo = JSON.parse(storage.getItem('_dwinfo'));
		state.token = storage.getItem('isToken');
		state.grqch = JSON.parse(storage.getItem('_userinfo')).grqch;
		state.zjhm = JSON.parse(storage.getItem('_userinfo')).zjhm;
		state.lxdh = JSON.parse(storage.getItem('_userinfo')).lxdh;
		state.grxh = JSON.parse(storage.getItem('_userinfo')).grxh;
		return state;
	}
}

const mutations = {
	set(state, data) {
		state.token = storage.getItem('isToken')?storage.getItem('isToken'):'';
		state.dwinfo = data.dwinfo;
		state.userinfo = data.userinfo;
		if(data.userinfo){
			if(data.dwinfo){
				storage.setItem('_dwinfo', JSON.stringify(data.dwinfo))
				data.userinfo.dwinfo = data.dwinfo;
			}
			storage.setItem('_userinfo', JSON.stringify(data.userinfo))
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
