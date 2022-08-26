/*eslint-disable*/
import idcardUpload from './idcardUpload'
export default{
    install(Vue){
        let idcardUploadObj = Vue.extend(idcardUpload)
        Vue.prototype.$idcardUpload = (ywbh,zjlist,grInfo,wjxh,wjmc) => {
          if(!document.querySelector('.mask')){
            let idcardUploadInit = new idcardUploadObj().$mount(document.createElement('div'))
            document.body.appendChild(idcardUploadInit.$el)
            idcardUploadInit.isShow=true
            idcardUploadInit.ywbh=ywbh
            idcardUploadInit.zjlistData=zjlist
            idcardUploadInit.grInfo=grInfo
            idcardUploadInit.wjxh=wjxh
            idcardUploadInit.wjmc=wjmc
            return new Promise((resolve, reject)=>{
              window.addEventListener('idcard',function(e){
                if(e.data.idcard){
                  resolve(e.data.idcard);
                }else{
                  reject('身份证上传窗口关闭')
                }
                window.removeEventListener('idcard',()=>{},false);
              },false)
            })
          }
        }
    }
}