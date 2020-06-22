//目前用于界面之间跳转传递参数对象
export default {
    namespaced: true,
    state: {
        obj: {},
        array: [],
        //暂时不用，用户个人单位信息，直接挂靠到了vue全局对象
        // loginuser:{}
    },
    actions: {},
    mutations: {
        setObj(state, val) {
            state.obj = val
        },
        clearObj(state){
            state.obj = {}
        },
        setArray(state, val) {
            state.array = val
        },
        clearArray(state){
            state.array = []
        },
        // setLoginuser(state, val) {
        //     state.loginuser = val
        // },
        // clearLoginuser(state){
        //     state.loginuser = {}
        // },
    }
}
