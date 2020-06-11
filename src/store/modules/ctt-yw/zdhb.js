export default {
    namespaced: true,
    state: {
        //要合并得源宗地
        origins: [],
        //合并后宗地
        target: null
    },
    actions: {},
    mutations: {
        setOrigins(state, val) {
            state.origins = val
        },
        setTarget(state, val) {
            state.target = val
        }
    }
}
