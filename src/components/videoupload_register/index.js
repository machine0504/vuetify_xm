/*eslint-disable*/
import videoUpload from './videoUpload'
export default{
    install(Vue){
        let videoUploadObj = Vue.extend(videoUpload)
        Vue.prototype.$videoUpload_register = (grInfo,wjbm) => {
          if(!document.querySelector('.mask')){
            let videoUploadInit = new videoUploadObj().$mount(document.createElement('div'))
            document.body.appendChild(videoUploadInit.$el)
            videoUploadInit.isShow=true
            videoUploadInit.grInfo=grInfo
            videoUploadInit.wjbm=wjbm
            return new Promise((resolve, reject)=>{
              window.addEventListener('video',function(e){
                if(e.data.video){
                  resolve(e.data.video);
                }else{
                    reject('用户取消操作')
                }
                window.removeEventListener('video',()=>{},false);
              },false)
            })
          }
        }
    }
}