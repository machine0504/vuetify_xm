const storage = window.localStorage||localStorage

const state = {
	token: '',
	grqch: '',
	zjhm: '',
	lxdh: '',
	dwinfo:[]
	
}

const getters = {
	get(state) {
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
		if(data.dwinfo&&data.dwinfo.length>0){
			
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
