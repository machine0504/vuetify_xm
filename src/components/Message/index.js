import Message from './Message'

export default {
    install(Vue) {
        let MessageObj = Vue.extend(Message)
        let messageInit = new MessageObj().$mount()
        document.body.appendChild(messageInit.$el)
        Vue.prototype.$message = {
            show: (msg,color,time) => {
                messageInit.msg=msg
                messageInit.color = color
                messageInit.time = time
                messageInit.value = true
            },
            hide: () => {
                messageInit.msg=''
                messageInit.value = false
            },
            info:(msg,time)=>{
                messageInit.msg=msg
                messageInit.color = '#2196f3'
                messageInit.time = time
                messageInit.value = true

            },
            error:(msg,time) =>{
                messageInit.msg=msg
                messageInit.color = '#ff5252'
                messageInit.time = time
                messageInit.value = true
            },
            warning:(msg,time)=>{
                messageInit.msg=msg
                messageInit.color = '#fb8c00'
                messageInit.time = time
                messageInit.value = true
            },
            success:(msg,time) =>{
                messageInit.msg=msg
                messageInit.color = '#4caf50'
                messageInit.time = time
                messageInit.value = true
            }

        }
    }
}
