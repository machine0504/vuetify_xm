const storage = window.localStorage||localStorage;
const session = window.sessionStorage || sessionStorage;

const state = {
	token: '',
	grqch: '',
	zjhm: '',
	lxdh: '',
	grxh:'',
	dwinfo:null,
	ssdwlb:null,
	choosedArr:null,
	
}

const getters = {
	get(state) {
		state.choosedArr = JSON.parse(storage.getItem('_choosedArr'));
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
		state.ssdwlb=data.ssdwlb
		if(data.userinfo){
			if(data.dwinfo){
				storage.setItem('_dwinfo', JSON.stringify(data.dwinfo))
				data.userinfo.dwinfo = data.dwinfo;
				data.userinfo.dwinfo.dwid = data.dwid;
			}
			storage.setItem('_userinfo', JSON.stringify(data.userinfo))
			storage.setItem('_ssdwlb',JSON.stringify(data.ssdwlb))
		}
		if(data[0]){
			if(data[0].hlist){
				storage.setItem('_choosedArr', JSON.stringify(data))
			}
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
