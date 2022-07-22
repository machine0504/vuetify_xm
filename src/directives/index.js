import Vue from 'vue';
let p=0,t=0;
Vue.directive('pullLoading', {
  bind: function (el, binding, vnode) {
		el.addEventListener('scroll',function(e){
			p = e.target.scrollTop;
			if(p<=t){
				//console.log('下滚')
			}else{
				//console.log('上滚')
			
				let distance  = e.target.scrollHeight - e.target.clientHeight-e.target.scrollTop;
				if(distance<=50*2||(distance>50*2&&distance<=e.target.clientHeight*0.01)){
					console.log(binding.arg)
					if(binding.arg==false){
						console.log(distance)
						binding.value();
					}
				}
			}
			setTimeout(()=>{t = p;},0);
		},false)
  },
	unbind: function (el, binding, vnode) {
		el.removeEventListener('scroll',function(){},false)
	}
})
Vue.directive('tablePullLoading', {
  bind: function (el, binding, vnode) {
		el.querySelector('.v-data-table__wrapper').addEventListener('scroll',function(e){
			p = e.target.scrollTop;
			if(p<=t){
				//console.log('下滚')
			}else{
				//console.log('上滚')
				let distance  = e.target.scrollHeight - e.target.clientHeight-e.target.scrollTop;
				if(distance<=50*2||(distance>50*2&&distance<=e.target.clientHeight*0.01)){
					if(binding.arg==false){
						binding.value();	
					}
				}
			}
			setTimeout(()=>{t = p;},0);
		},false)
  },
	unbind: function (el, binding, vnode) {
		el.querySelector('.v-data-table__wrapper').removeEventListener('scroll',function(){},false)
	}
})
Vue.directive('bitmaxheight', {
  bind: function (el, binding, vnode) {
		if(binding.value>0){
			el.querySelector('.v-data-table__wrapper').style = 'max-height:'+binding.value+'px !important';
		}	
  }
})


  
  
  
  