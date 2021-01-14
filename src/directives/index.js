import Vue from 'vue';

Vue.directive('pullLoading', {
  bind: function (el, binding, vnode) {
		el.addEventListener('scroll',function(e){
			console.log(e.target.scrollHeight-e.target.clientHeight-e.target.scrollTop)
			if(e.target.scrollHeight - e.target.clientHeight-e.target.scrollTop<=50*2||){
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
