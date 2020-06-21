import Msg from './msg.vue';

export default {
    install(Vue) {
        let MsgObj = Vue.extend(Msg)
        let MsgInit = new MsgObj().$mount()
        document.body.appendChild(MsgInit.$el)
		Vue.prototype.$msg = {
			show:(msg,color,time)=>{
				MsgInit.msg = msg
				MsgInit.show = true
			}
		}
    }
}