/*eslint-disable*/
import InputDialog from './inputDialog';
export default {
	install( Vue ) {
		let inputDialogObj = Vue.extend( InputDialog )
		Vue.prototype.$inputDialog = ( data, callBack,colseBack) => {
			let inputDialogInit = new inputDialogObj( ).$mount( document.createElement( 'div' ) )
			document.body.appendChild( inputDialogInit.$el )
			inputDialogInit.data = data;
			inputDialogInit.callBack = callBack;
			inputDialogInit.colseBack = colseBack;
			inputDialogInit.isShow = true;
		}
	}
}
