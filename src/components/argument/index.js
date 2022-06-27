/*eslint-disable*/
import argument from './argument'
export default {
    install(Vue) {
        let argumentObj = Vue.extend(argument)
        Vue.prototype.$argument = () => {
            let argumentInit = new argumentObj().$mount(document.createElement('div'))
            document.body.appendChild(argumentInit.$el)
            argumentInit.isShow = true
            return new Promise((resolve, reject) => {
                window.addEventListener('argument', function (e) {
                    if (e.data.argument) {
                        resolve(e.data.argument);
                    }
                    window.removeEventListener('argument', () => { }, false);
                }, false)
            })
        }
    }
}


