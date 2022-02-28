/*eslint-disable*/
import Signature from './index.vue';
export default{
    install(Vue){
        let SignatureObj = Vue.extend(Signature);
				Vue.prototype.$signature = async (data)=>{
					if(!document.querySelector(".bit-signature")){
						let SignatureInit = new SignatureObj().$mount(document.createElement('div'))
						document.body.appendChild(SignatureInit.$el)
						SignatureInit.name=data.name
						SignatureInit.ywbh=data.ywbh
						SignatureInit.hddy=data.hddy
						return new Promise((resolve, reject)=>{
							window.addEventListener('signatureBack',function(e){
								if(e.data.imgdata){
									resolve(e.data.imgdata);
								}else{
									reject('数据获取失败')
								}
								window.removeEventListener('signatureBack',()=>{},false);
							},false)
						})
					}	
				}
    }
}