/*eslint-disable*/
import videoUpload from './videoUpload'
export default{
    install(Vue){
        let videoUploadObj = Vue.extend(videoUpload)
        Vue.prototype.$videoUpload = (ywbh,grInfo,zjxh,zjmc) => {
          if(!document.querySelector('.mask')){
            let videoUploadInit = new videoUploadObj().$mount(document.createElement('div'))
            document.body.appendChild(videoUploadInit.$el)
            videoUploadInit.isShow=true
            videoUploadInit.ywbh=ywbh
            videoUploadInit.grInfo=grInfo
            videoUploadInit.zjxh=zjxh
            videoUploadInit.zjmc=zjmc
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