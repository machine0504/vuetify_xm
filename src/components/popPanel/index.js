/*eslint-disable*/
import popPanel from './popPanel'
export default {
	install( Vue ) {
		let popPanelObj = Vue.extend( popPanel )
		Vue.prototype.$popPanel = ( msg, callBack) => {
			let popPanelInit = new popPanelObj( ).$mount( document.createElement( 'div' ) )
			document.body.appendChild( popPanelInit.$el )
			popPanelInit.msg = msg;
			popPanelInit.callBack = callBack;
			popPanelInit.isShow = true;
		}
	}
}
