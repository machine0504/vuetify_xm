/*eslint-disable*/
import Signature from './index.vue';
export default{
    install(Vue){
        let SignatureObj = Vue.extend(Signature);
				// Vue.prototype.$signature = {
				// 	show:async (backData,res)=>{
				// 		if(backData==void 0){
				// 			let SignatureInit = new SignatureObj().$mount(document.createElement('div'))
				// 			document.body.appendChild(SignatureInit.$el)
				// 		}
				// 		if(backData){
				// 			return Promise.resolve(res);
				// 		}
				// 	},
				// 	hide:async (e,res)=>{
				// 		document.querySelector('.bit-signature').remove();
				// 		return Vue.prototype.$signature.show(true,res);
				// 	}
				// }
				Vue.prototype.$signature = async ()=>{
					let SignatureInit = new SignatureObj().$mount(document.createElement('div'))
					document.body.appendChild(SignatureInit.$el)
					
					return new Promise((resolve, reject)=>{
						window.addEventListener('signatureBack',function(e){
							resolve(e.data.imgdata);
							window.removeEventListener('signatureBack',()=>{},false);
						},false)
					})
				}
    }
}