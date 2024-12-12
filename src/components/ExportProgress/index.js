import ExportProgress from './ExportProgress'
export default {
    install(Vue) {
        let ComponentObj = Vue.extend(ExportProgress)
        let ComponentInit = new ComponentObj().$mount()
        document.body.appendChild(ComponentInit.$el)
        Vue.prototype.$exportProgress = {
            show: () => {
                ComponentInit.active = true
            },
            hide: () => {
                ComponentInit.active = false
            }
        }
    }
}