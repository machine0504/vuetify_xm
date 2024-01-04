import Vue from 'vue';
import App from './App.vue';
import vuetify from './plugins/vuetify';
import router from './router/router';
import 'url-search-params-polyfill';//让IE兼容new URLSearchParams()
import store from './store/index';
import '@/directives/index';

//IM监听消息
function onMessageReceived(event){
	let bitImChatVueComponent = null;
	try{
		let arr = app.$children[0].$children[0].$children[0].$children;
		if(arr&&arr.length>0){
			arr.some(val=>{
				if(val.chatScrollToBottom){
					bitImChatVueComponent = val;
					return true
				}
			})
		}
	}catch{}
	event.data.forEach((message) => {
		if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_TEXT) {
			console.log('文本消息:',message,app);
			if(bitImChatVueComponent&&bitImChatVueComponent.conversationID===message.conversationID){
				bitImChatVueComponent.chatScrollToBottom(message);
			}
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_IMAGE) {
			console.log('图片消息:',message);
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_SOUND) {
			console.log('音频消息:',message);
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_VIDEO) {
			console.log('视频消息:',message);
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_FILE) {
			console.log('文件消息:',message);
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_CUSTOM) {
			console.log('自定义消息:',message);
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_MERGER) {
			console.log('合并消息:',message);
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_LOCATION) {
			console.log('地理位置消息:',message);
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_GRP_TIP) {
			console.log('群提示消息:',message);
		} else if (message.type === Vue.prototype.$chatIm.TencentCloudChat.TYPES.MSG_GRP_SYS_NOTICE) {
			console.log('群系统通知:',message);
		}
	});
}
//IM监听会话
function onConversationListUpdated(event){
	let bitImListVueComponent = null;
	try{
		let arr = app.$children[0].$children[0].$children[0].$children;
		if(arr&&arr.length>0){
			arr.some(val=>{
				if(val.getConversationList){
					bitImListVueComponent = val;
					return true
				}
			})
		}
	}catch{}
	console.log('IM监听会话：',event.data,app);
	if(bitImListVueComponent){
		bitImListVueComponent.getConversationList();
	}
}

//IM全局
Vue.prototype.$chatIm = {
	chat:null,
	TencentCloudChat:null,
	znkfGroupID:'',
	kfUserIdList:['979cab95ca7a9d1fc51c8e7b9436af1b'],
	init:async (chat,TencentCloudChat,userId,userSig,grxh)=>{
		let _this = Vue.prototype;
		_this.$chatIm.chat = chat;
		_this.$chatIm.TencentCloudChat = TencentCloudChat;
		await _this.$chatIm.chat.off(_this.$chatIm.TencentCloudChat.EVENT.MESSAGE_RECEIVED,onMessageReceived);
		await _this.$chatIm.chat.off(_this.$chatIm.TencentCloudChat.EVENT.CONVERSATION_LIST_UPDATED, onConversationListUpdated);
		console.log(_this.$chatIm.chat.getLoginUser(),'---',userId)
		if(_this.$chatIm.chat.getLoginUser()!=userId||!_this.$chatIm.znkfGroupID){
			console.log('初始化IM开始!');
			if(_this.$chatIm.chat.getLoginUser()){
				await _this.$chatIm.chat.logout().then(async()=>{
					
				}).catch(function(imError) {
					console.warn('logout error:', imError);
				});
			}
			_this.$chatIm.chat.on(_this.$chatIm.TencentCloudChat.EVENT.SDK_READY,async()=>{
				await _this.$chatIm.chat.getGroupList().then(async list=>{
					console.log(list)
					let kfIndex = -1; 
					if(list&&list.data&&list.data.groupList&&list.data.groupList.length>0){
						kfIndex = await list.data.groupList.findIndex(val=>val.groupID===`znkf_${grxh}`);
					}
					if(kfIndex!=-1){
						_this.$chatIm.znkfGroupID = `znkf_${grxh}`;
						await _this.$chatIm.chat.on(_this.$chatIm.TencentCloudChat.EVENT.MESSAGE_RECEIVED, onMessageReceived);
						await _this.$chatIm.chat.on(_this.$chatIm.TencentCloudChat.EVENT.CONVERSATION_LIST_UPDATED, onConversationListUpdated);
						console.log('初始化IM结束1!',_this.$chatIm.znkfGroupID);
					}else{
						await _this.$http.post('/chat/createGroup',{Type:'znkf',UserID:userId},{bitload: false }).then(async r=>{
							_this.$chatIm.znkfGroupID = r.GroupId;
							await _this.$chatIm.chat.on(_this.$chatIm.TencentCloudChat.EVENT.MESSAGE_RECEIVED, onMessageReceived);
							await _this.$chatIm.chat.on(_this.$chatIm.TencentCloudChat.EVENT.CONVERSATION_LIST_UPDATED, onConversationListUpdated);
							console.log('初始化IM结束2!',_this.$chatIm.znkfGroupID);
						})	
					}
				})
			});
			await _this.$chatIm.chat.login({userID: userId, userSig: userSig});
		}else{
			console.log('初始化IM!',_this.$chatIm.znkfGroupID);
			await _this.$chatIm.chat.on(_this.$chatIm.TencentCloudChat.EVENT.MESSAGE_RECEIVED, onMessageReceived);
			await _this.$chatIm.chat.on(_this.$chatIm.TencentCloudChat.EVENT.CONVERSATION_LIST_UPDATED, onConversationListUpdated);
		}
	}
}


//图片懒加载
import VueLazyload from 'vue-lazyload' 
Vue.use(VueLazyload, {
  error: require('./assets/imgerr.jpg'),
  loading: require('./assets/loading.gif')
})

import hevueImgPreview from 'hevue-img-preview'
Vue.use(hevueImgPreview)


import element from './element/index'
Vue.use(element)
//引入wx jssdk
import wx from "weixin-js-sdk";
Vue.prototype.$wx = wx
//视频播放器
import Video from 'video.js'
import 'video.js/dist/video-js.css'
Vue.prototype.$video = Video

//注册全局组件
import plugins from './components/index'
Vue.use(plugins);
//引入滑动验证组件
// import SlideVerify from 'vue-monoplasty-slide-verify';
// Vue.use(SlideVerify);
// import VueSimpleVerify from 'vue-simple-verify'
// import '../node_modules/vue-simple-verify/dist/vue-simple-verify.css'

// Vue.component('vue-simple-verify', VueSimpleVerify)
// 将自动注册所有组件为全局组件
import dataV from '@jiaminghi/data-view'
Vue.use(dataV)
//引入loading组件
import Loading from './components/Loading'
Vue.use(Loading)
//引入百分比loading组件
import Progress from './components/Progress'
Vue.use(Progress)

//引入返回组件
import goBack from './components/goback'
Vue.use(goBack)

//页面的配置
import Bitconfig from '@/common/bitconfig.js'
Vue.prototype.$bitconfig = Bitconfig;

//公共方法的JS
import Bit from '@/common/common.js'
Vue.prototype.$bit = Bit;

//http请求挂载
import http from './common/http'
Vue.prototype.$http = http

Vue.config.productionTip = false


//终端判断挂载
import isSystem from './common/system'
Vue.prototype.$system = isSystem

//是否app
import isapp from './common/isapp'
Vue.prototype.$app = isapp

//存储查询条件
import {setSearch} from './common/search'
Vue.prototype.$setSearch = setSearch

//获取查询条件
import {getSearch} from './common/search'
Vue.prototype.$getSearch = getSearch

//引入邢台js桥接
import Bridge from '../public/jsSDK/ssztopen'
Vue.prototype.$bridge = Bridge

//引入confirm组件
import confirm from './components/confirm/index'
Vue.use(confirm)

//引入argument组件
import argument from './components/argument/index'
Vue.use(argument)

//引入inputDialog组件
import inputDialog from './components/inputDialog/index'
Vue.use(inputDialog)

//引入popNotice组件
import popNotice from './components/popNotice/index'
Vue.use(popNotice)


//引入popPanel组件
import popPanel from './components/popPanel/index'
Vue.use(popPanel)

//引入身份证上传组件
import idcardUpload from './components/idcardupload/index'
Vue.use(idcardUpload)

//引入视频上传组件
import videoUpload from './components/videoupload/index'
Vue.use(videoUpload)

//引入视频上传组件
import videoUpload_register from './components/videoupload_register/index'
Vue.use(videoUpload_register)

//重庆人脸识别-pc组件
import cqface from './components/cqface/index'
Vue.use(cqface)

//重庆人脸识别-mobile组件
// import cqface_mobile from './components/cqface_mobile/index'
// Vue.use(cqface_mobile)

//引入发送验证码上传组件
import sendCode from './components/sendcode/index'
Vue.use(sendCode)

//引入message组件
import Message from './components/Message'
Vue.use(Message)

//引入shareCode组件
import ShareCode from './components/shareCode/index.js'
Vue.use(ShareCode)

//引入Signature组件
import Signature from '@/components/qianming/index.js'
Vue.use(Signature)

//业务日志组件
import ywrz from '@/components/ywrz'
Vue.use(ywrz)

//api的JS
import BitApi from '@/apis/api-wxt.js'
Vue.prototype.$api = BitApi;

//bit-empty组件
import BitEmpty from '@/components/ui/bit-empty/index.js'
Vue.use(BitEmpty)

//bit-input组件
import BitInput from '@/components/ui/bit-input/index.js'
Vue.use(BitInput)

//bit-input-2组件
import BitInput2 from '@/components/ui/bit-input-2/index.js'
Vue.use(BitInput2)

//bit-date组件
import BitDate from '@/components/ui/bit-date/index.js'
Vue.use(BitDate)

//bit-file-input组件
import BitFileInput from '@/components/ui/bit-file-input/index.js'
Vue.use(BitFileInput)

//bit-select组件
import BitSelect from '@/components/ui/bit-select/index.js'
Vue.use(BitSelect)

import BitSelect2 from '@/components/ui/bit-select-2/index.js'
Vue.use(BitSelect2)

//bit-radio组件
import BitRadio from '@/components/ui/bit-radio/index.js'
Vue.use(BitRadio)

//bit-checkbox组件
import BitCheckbox from '@/components/ui/bit-checkbox/index.js'
Vue.use(BitCheckbox)

//bit-autocomplete组件
import BitAutocomplete from '@/components/ui/bit-autocomplete/index.js'
Vue.use(BitAutocomplete)


//bit-title组件
import BitTitle from '@/components/ui/bit-title/index.js'
Vue.use(BitTitle)

//bit-tip组件
import BitTip from '@/components/ui/bit-tip/index.js'
Vue.use(BitTip)


//资源-地籍区组件：bit-res-djq
import BitResDjq from '@/components/res/bit-res-djq/index.js'
Vue.use(BitResDjq)

//资源-地籍区组件：bit-res-djq
import BitResDjzq from '@/components/res/bit-res-djzq/index.js'
Vue.use(BitResDjzq)

//资源-宗地组件：bit-res-zd
import BitResZd from '@/components/res/bit-res-zd/index.js'
Vue.use(BitResZd)

//资源-幢组件：bit-res-zh1
import BitResZh1 from '@/components/res/bit-res-zh1/index.js'
Vue.use(BitResZh1)

//资源-建设项目组件：bit-res-jsxm
import BitResJsxm from '@/components/res/bit-res-jsxm/index.js'
Vue.use(BitResJsxm)

//资源-行政区划：bit-res-xzqh
import BitResXZQH from '@/components/res/bit-res-xzqh/index.js'
Vue.use(BitResXZQH)

//资源-填写意见：bit-res-txyj
import BitResTXYJ from '@/components/res/bit-res-txyj/index.js'
Vue.use(BitResTXYJ)

//资源-层组件：bit-res-c1
import BitResC1 from '@/components/res/bit-res-c1/index.js'
Vue.use(BitResC1)

//资源-文档组件：bit-res-word
import BitResWord from '@/components/res/bit-res-word/index.js'
Vue.use(BitResWord)

//资源-户组件：bit-res-h
import BitResH from '@/components/res/bit-res-h/index.js'
Vue.use(BitResH)

//资源-单位组件：bit-res-dw
import BitResDw from '@/components/res/bit-res-dw/index.js'
Vue.use(BitResDw)

//资源-单位组件：bit-res-dw2
import BitResDw2 from '@/components/res/bit-res-dw2/index.js'
Vue.use(BitResDw2)

//资源-个人组件：bit-res-gr
import BitResGr from '@/components/res/bit-res-gr/index.js'
Vue.use(BitResGr)

//资源-个人组件(调整)：bit-res-gr2
import BitResGr2 from '@/components/res/bit-res-gr2/index.js'
Vue.use(BitResGr2)

//资源-上传组件：bit-res-upload
import BitResUpload from '@/components/res/bit-res-upload/index.js'
Vue.use(BitResUpload)

//CTT活动组件
import BitHd from '@/components/res/bit-hd/index.js'
Vue.use(BitHd)

//引入分页组件
import BitPagenation from '@/components/pagenation/index.js'
Vue.use(BitPagenation)

//公共加载更多组件
import BitLoadmore from '@/components/loadmore/index.js'
Vue.use(BitLoadmore)

//自定义滚动条
import ScrollBar from '@/common/scrollbar'
//对应的css
import "perfect-scrollbar/css/perfect-scrollbar.css";
Vue.directive('fixed-scroll', ScrollBar)
//xtmc
Vue.prototype.$xtmc = ''

Vue.prototype.$eventBus = new Vue()
const app= new Vue({
  vuetify,
  store,
  router,
  render: h => h(App)
}).$mount('#app')

export default app;