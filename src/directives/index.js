import Vue from 'vue';

Vue.directive('pullLoading', {
  bind: function (el, binding, vnode) {
		el.addEventListener('scroll',function(e){
			let distance  = e.target.scrollHeight - e.target.clientHeight-e.target.scrollTop;
			if(distance<=50*2||(distance>50*2&&distance<=e.target.clientHeight*0.01)){
				if(binding.arg==false){	
					binding.value();
				}	
			}
		},false)
  },
	unbind: function (el, binding, vnode) {
		el.removeEventListener('scroll',function(){},false)
	}
})
