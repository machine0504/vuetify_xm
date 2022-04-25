/*eslint-disable*/
import inputDialog from './index.vue';
export default{
    install(Vue){
        let InputDialogObj = Vue.extend(inputDialog);
				Vue.prototype.$inputDialog = async (data)=>{
					if(!document.querySelector(".bit-input-dialog")){
						let InputDialogInit = new InputDialogObj().$mount(document.createElement('div'))
						document.body.appendChild(InputDialogInit.$el)
						InputDialogInit.data=data?data:[];
						InputDialogInit.show=true;
						return new Promise((resolve, reject)=>{
							window.addEventListener('InputDialogBack',function(e){
								console.log(e)
								if(e.data){
									resolve(e.data);
								}else{
									reject('数据获取失败')
								}
								window.removeEventListener('InputDialogBack',()=>{},false);
							},false)
						})
					}	
				}
    }
}