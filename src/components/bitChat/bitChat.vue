<template>
	<div class="bit-chat">
		<div class="bit-chat-menu" v-if="!isOpen">
			<span class="logo" title="人工咨询" @click="bitChatLogin">
				<v-icon style="font-size: 35px;transform: scaleX(-1);">mdi-chat-processing-outline</v-icon>
			</span>
		</div>
		<div class="bit-chat-content" draggable="true" v-if="isOpen">
			<div class="top-tool">
				<div class="l">
					<h3>{{grInfo.yddhhm}}</h3>
				</div>
				<div class="r">
					<v-icon title="最小化" class="tool-icon" @click="isOpen=!isOpen">mdi-window-minimize</v-icon>
				</div>
			</div>
		</div>
	</div>
</template>
<script>
export default {
  name: "bitChat",
	components:{},
  props: {},
  data() {
    return {
      isOpen: false, 
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
    };
  },
  created() {
    
  },
  mounted() {},
  destroyed() {},
  methods: {
    //登录
		bitChatLogin(){
			if(this.$bit.chatIm.kfUserIdList.indexOf(this.grInfo.im_UserID)!=-1){
				this.$bit.router.push('/bitim/list')
			}else{
				this.$bit.chatIm.chat.getConversationList([`GROUPznkf_${this.grInfo.grxh}`]).then(async list=>{
					let item = list.data.conversationList[0];
					console.log(item)
					if(!item){return false}
					this.$bit.router.push('/bitim/chat',{conversationID:item.conversationID,groupID:item.groupProfile.groupID,name:encodeURIComponent(item.groupProfile.name)})
				})
			}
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
    
  }
};
</script>
<style lang="scss" scoped>
.bit-chat {
	
}
.bit-chat-menu{
	position: fixed;
	right: 0;
	bottom: 110px;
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
