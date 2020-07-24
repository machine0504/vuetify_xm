
const state = {
	logoType:1,
	title:'',
	canBack:false,

}

const getters = {
	get(state) {
		return state;
	}
}

const mutations = {
	set(state, data) {
		state.logoType = +data.logoType>0?data.logoType:1;
		state.title = data.title;
		state.canBack = data.data==true?true:false;
	},
	setTitle(state,title){
			state.title = title;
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
