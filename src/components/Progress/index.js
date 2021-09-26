import Progress from './Progress'
// import Loading from '../nloading/loading'
export default {
    install(Vue) {
        let ComponentObj = Vue.extend(Progress)
        let ComponentInit = new ComponentObj().$mount()
        document.body.appendChild(ComponentInit.$el)
        Vue.prototype.$progress = {
            show: () => {
                ComponentInit.active = true
            },
            hide: () => {
                ComponentInit.active = false
            }
        }
    }
}