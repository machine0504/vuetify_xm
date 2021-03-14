/*eslint-disable*/
import Signature from './index.vue';
export default{
    install(Vue){
        let SignatureObj = Vue.extend(Signature);
				Vue.prototype.$signature = async (name)=>{
					if(!document.querySelector(".bit-signature")){
						let SignatureInit = new SignatureObj().$mount(document.createElement('div'))
						document.body.appendChild(SignatureInit.$el)
						SignatureInit.name=name
						return new Promise((resolve, reject)=>{
							window.addEventListener('signatureBack',function(e){
								if(e.data.imgdata){
									resolve(e.data.imgdata);
								}
								window.removeEventListener('signatureBack',()=>{},false);
							},false)
						})
					}	
				}
    }
}