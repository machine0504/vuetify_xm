import Message from './Message'

export default {

    install(Vue) {
        let MessageVue = Vue.extend(Message)
        let messageInit = null
        let show = (msg, color, time) => {
            if(messageInit){
                messageInit.value = false
            }

            let MessageObj = new MessageVue()
             messageInit = MessageObj.$mount()
            document.body.appendChild(messageInit.$el)
            messageInit.msg = msg
            messageInit.color = color
            messageInit.time = time
            messageInit.value = true
        }

        Vue.prototype.$message = {
            show,
            info: (msg, time) => {
                show(msg, '#2196f3', time)
            },
            error: (msg, time) => {
                if(!time){
                    time = 1000
                }
                show(msg, '#ff5252', time)
            },
            warning: (msg, time) => {
                show(msg, '#fb8c00', time)
            },
            success: (msg, time) => {
                show(msg, '#4caf50', time)
            }

        }
    }
}
