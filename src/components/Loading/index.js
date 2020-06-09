import Loading from './Loading'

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
