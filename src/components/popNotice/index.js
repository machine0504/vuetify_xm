/*eslint-disable*/
import InputDialog from './popNotice';
import Vuetify from 'vuetify/lib'
export default {
	install( Vue ) {
		let popNoticeObj = Vue.extend( InputDialog );
		Vue.prototype.$popNotice = ( config, callBack) => {
			let popNoticeInit = new popNoticeObj( ).$mount( document.createElement( 'div' ) );
			document.body.appendChild( popNoticeInit.$el );
			popNoticeInit.$vuetify = new Vuetify().framework;
			popNoticeInit.config = config;
			popNoticeInit.callBack = callBack?callBack:()=>{};
			popNoticeInit.isShow = true;
		}
	}
}
