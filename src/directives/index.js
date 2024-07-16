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
// 阻止按钮重复提交
Vue.directive("preventRepeatClick", {
    bind: function (el, binding, vnode) { // 每当指令绑定到元素上的时候，会立即执行这个bind函数，只执行一次
        function clickHandler(e) {
            // 这里判断点击的元素是否是本身，是本身，则返回
            if (el.contains(e.target)) {
                if (!el.disabled) {
                    el.disabled = true
                    setTimeout(() => {
                        el.disabled = false
                    }, binding.value || 3000)
                }
                return false;
            }
            // 判断指令中是否绑定了函数    // 如果绑定了函数 则调用那个函数，此处binding.value就是handleClose方法
            if (binding.expression) {
                binding.value(e);
            }
        }
        // 给当前元素绑定个私有变量，方便在unbind中可以解除事件监听
        el.__vueClickOutside__ = clickHandler;
        document.addEventListener('click', clickHandler);
    },
    unbind(el, binding) {   // 解除事件监听
        document.removeEventListener('click', el.__vueClickOutside__);
        delete el.__vueClickOutside__;
    }
});


  
  
  
  