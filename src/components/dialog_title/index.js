/*eslint-disable*/
import DialogTitle from './index.vue';
export default{
    install(Vue){
        let DialogTitleObj = Vue.extend(DialogTitle);
        Vue.prototype.$DialogTitle = async (data)=>{
            if(!document.querySelector(".bit-dialogtitle")){
                let DialogTitleInit = new DialogTitleObj().$mount(document.createElement('div'))
                document.body.appendChild(DialogTitleInit.$el)
                DialogTitleInit.show=true
                DialogTitleInit.path=data.path
                DialogTitleInit.name=data.name
                return new Promise((resolve,reject)=>{
                    window.addEventListener('dialogBack',function(e){
                        if(e.data.path){
                            resolve(e.data.path);
                        }else{
                            reject('数据获取失败')
                        }
                        window.removeEventListener('dialogBack',()=>{},false);
                    },false)
                })
            }
        }
    }
}