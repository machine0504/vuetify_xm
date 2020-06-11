export default {
    namespaced: true,
    state: {
        //要合并得源宗地
        origins: [],
        //合并后宗地
        target: {}
    },
    actions: {},
    mutations: {
        setOrigins(state, val) {
            state.origins = val
        },
        setTarget(state, val) {
            state.target = val
        },
        clearOrigins(state){
            state.origins = []
        },
        clearTarget(state){
            state.target = {}
        }
    }
}
