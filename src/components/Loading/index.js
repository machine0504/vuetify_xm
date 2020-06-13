import Loading from './Loading'
// import Loading from '../nloading/loading'
export default {
    install(Vue) {
        let ComponentObj = Vue.extend(Loading)
        let ComponentInit = new ComponentObj().$mount()
        document.body.appendChild(ComponentInit.$el)
        Vue.prototype.$loading = {
            show: () => {
                ComponentInit.active = true
            },
            hide: () => {
                ComponentInit.active = false
            }
        }
    }
}
