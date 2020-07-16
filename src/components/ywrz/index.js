import Ywrz from './ywrz'
export default {
	install(Vue) {
		let YwrzObj = Vue.extend(Ywrz);
		let YwrzInit = new YwrzObj().$mount();
		Vue.prototype.$ywrz = (ywbh) => {
			console.log("YwrzInit对象", YwrzInit)
			if (!YwrzInit.show) {
				Vue.prototype.$api.getProcess({
					ywbh: ywbh
				}).then(res => {
					console.log("公共业务日志组件，获取数据", res);
					res.ywrz.shift();//删除正在进行中的日志
					YwrzInit.ywrz = res.ywrz;
					YwrzInit.show = true;
					document.body.appendChild(YwrzInit.$el)
				}).catch(err => {
					Vue.prototype.$message.error(err);
				});
			}
		}
	}
}
