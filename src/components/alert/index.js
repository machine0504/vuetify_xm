import Alert from './alert'
export default{
    install(Vue){
        let AlertObj = Vue.extend(Alert)
        Vue.prototype.$alert = (msg,type='success') => {
          let AlertInit = new AlertObj().$mount(document.createElement('div'))
          console.log(AlertInit)
          document.body.appendChild(AlertInit.$el)
          AlertInit.type=type
          AlertInit.msg=msg
        }
    }
}