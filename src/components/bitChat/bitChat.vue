<template>
	<div class="bit-chat">
		<!-- <div class="bit-chat-menu" v-if="!isOpen">
			<span class="logo" title="消息" @click="bitChatLogin">
				<v-icon style="font-size: 35px;transform: scaleX(-1);">mdi-chat-processing-outline</v-icon>
			</span>
		</div> -->
		<div class="bit-chat-content" draggable="true" v-if="Open">
			<div class="top-tool">
				<div class="l">
					<h3>{{grInfo.yddhhm}}</h3>
				</div>
				<div class="r">
					<v-icon title="最小化" class="tool-icon" @click="CloseOpen">mdi-window-minimize</v-icon>
				</div>
			</div>
			<chatIm></chatIm>
		</div>
	</div>
</template>
<script>
import chatIm from '@/pages/chat/chat.vue';
import { genTestUserSig } from "@/TUIKit";
import { TUILogin } from "@tencentcloud/tui-core";
export default {
  name: "bitChat",
	components:{chatIm},
    props: {
	isOpen:{
		type: Boolean,
		default: () => {
			return false;
		}
	}
  },
  watch:{
	'isOpen'(nVal){
		if(nVal){
			this.bitChatLogin()
		}else{
			this.Open = !this.Open
		}
	},
  },
  data() {
    return {
	  grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
	  Open:false,
    };
  },
  created() {
    
  },
  mounted() {},
  destroyed() {},
  methods: {
    //登录
		async bitChatLogin(){
			const userID = this.grInfo.grqch +  this.grInfo.zjhm.substr(this.grInfo.zjhm.length - 6); // User ID
			console.log(userID)
			const SDKAppID = 1600053167; // Your SDKAppID
			const secretKey = "1eeeb7441207fd3a08db2852a8e9d1e96ff5922c79d72931231836a5841d178b"; //Your secretKey
			// const SDKAppID = 1600013353; // Your SDKAppID
			// const secretKey = "f477a1d755103799120bb6d5c8f176b344441bcab448bcb4629492508ff5acad"; //Your secretKey
			
			// TUICore login
			let token = localStorage.getItem('isToken') 
			let userSig = await this.$http.get('/chat/getTxUserSig?token='+token)
			TUILogin.login({
			  SDKAppID,
			  userID,
			  // UserSig 是用户登录即时通信 IM 的密码，其本质是对 UserID 等信息加密后得到的密文。
			  // 该方法仅适合本地跑通 Demo 和功能调试，详情请参见 https://cloud.tencent.com/document/product/269/32688
			//   userSig: genTestUserSig({
			//     SDKAppID,
			//     secretKey,
			//     userID,
			//   }).userSig,
			  userSig:userSig,
			  // 如果您需要发送图片、语音、视频、文件等富媒体消息，请设置为 true
			  useUploadPlugin: true,
			  // 本地审核可识别、处理不安全、不适宜的内容，为您的产品体验和业务安全保驾护航
			  // 此功能为增值服务，请参考：https://cloud.tencent.com/document/product/269/79139
			  // 如果您已购买内容审核服务，开启此功能请设置为 true
			  useProfanityFilterPlugin: false,
			  framework: "vue2",
			});
			this.Open=!this.Open
		},
    //打开 对话框
    openFn() {
      this.peripheralDialog = true;
			setTimeout(()=>{
				this.peripheralDialog = false;
			},2000)
    },
    //关闭 对话框
    closeFn() {
      this.peripheralDialog = false;
    },
	CloseOpen(){
		this.$emit('CloseOpen' )
	},
    
  }
};
</script>
<style lang="scss" scoped>
.bit-chat {
	
}
.bit-chat-menu{
	position: fixed;
	right: 0;
	bottom: 140px;
	z-index: 999;
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
}
.bit-chat-menu .logo {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #ffa85b;
  color: #fff;
  width: 50px;
  height: 50px;
  border-radius: 2px;
  overflow: hidden;
  opacity: 0.65;
  position: relative;
  cursor: pointer;
  margin-top: 1px;
}
.bit-chat-menu .logo:hover {
  background-color: #ff9957;
}
.bit-chat-menu .logo > i {
  color: #fff;
  font-size: 35px;
}
.bit-chat-content{
	position: fixed;
	top: 80px;
	right: 1px;
	bottom: 80px;
	z-index: 999;
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	background-color: #fff;
	width: 50%;
	max-width: 815px;
	min-width: 320px;
	outline: 1px solid #ccc;
	border-radius: 4px;
	overflow: hidden;
	.top-tool{
		display: flex;
		justify-content:space-between;
		align-items: center;
		width: 100%;
		height: 40px;
		padding: 5px 16px;
		border-bottom: 1px solid #ccc;
		.l{
			
		}
		.r{
			display: flex;
			justify-content:center;
			align-items: center;
			.tool-icon{
				font-size:30px;
				cursor: pointer;
			}
		}
	}
}
</style>
