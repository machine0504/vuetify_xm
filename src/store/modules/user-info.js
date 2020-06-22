const storage = window.localStorage||localStorage

const state = {
	token: '',
	grqch: '',
	zjhm: '',
	lxdh: '',
	rolesId:'',//30 消费  26 银行操作员 11预审工作人员
	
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
		if(data.roles.length>0){
			data.roles.forEach(val=>{
				if(state.rolesId.indexOf(val.id)==-1){
					state.rolesId += (state.rolesId==''?'':',')+val.id+'';
				}
			})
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
