
const state = {
	logoType:1,
	title:'',
	canBack:false,
	version:{
		dqversion:'',
		fwversion:''
	},
	routechange:'',
	nokeepdata:[]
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
	},
	setVersion(state,data){
		state.version.version = data;
	},
	setRouteChange(state,data){
		state.routechange = data;
	},
	setNokeepdata(state,data){
		if(state.nokeepdata.indexOf(data)<0){
			state.nokeepdata.push(data)
		}
	},
	clearNokeepdata(state,data){
		state.nokeepdata = state.nokeepdata.filter(item=>{
			return item!=data
		})
	},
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
