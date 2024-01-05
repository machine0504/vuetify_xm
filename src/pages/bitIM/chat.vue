<template>
  <div class="chat-container">
		<div class="chat-title">
			<template v-if="$bit.chatIm.kfUserIdList.indexOf(grInfo.im_UserID)!=-1">
				<span>{{name.split('_')[0]==='znkf'?`${name.split('_')[1]}的咨询`:name.split('_')[0]}}</span>
			</template>
			<template v-else>
				<span>{{name.split('_')[0]==='znkf'?'人工咨询':name.split('_')[0]}}</span>
			</template>
		</div>
		<div class="chat-content">
			<div class="chat-scroll" ref="chatScrollRef">
				<div class="list-chat">
					<template v-for="(list,index) in messageList">
						<template v-if="list.from === grInfo.im_UserID">
							<div class="chat-item chat-item-right" :key="'list_right_'+index">
								<div class="chat-item-t">
									<span>{{$bit.bitDateFormat(+`${list.time}000`)}}</span>
								</div>
								<div class="chat-item-b">
									<div class="chat-item-b-l">
										<div class="chat-item-b-t">
											<span>{{list.nick.split('_')[0]}}</span>
										</div>
										<div class="chat-item-b-b">
											<span>{{list.payload.text}}</span>
										</div>
									</div>
									<div class="chat-item-b-r">
										<v-img src="@/assets/avtar.png"></v-img>
									</div>	
								</div>
							</div>
						</template>
						<template v-else>
							<div class="chat-item chat-item-left" :key="'list_left_'+index">
								<div class="chat-item-t">
									<span>{{$bit.bitDateFormat(+`${list.time}000`)}}</span>
								</div>
								<div class="chat-item-b">
									<div class="chat-item-b-l">
										<v-img src="@/assets/avtar.png"></v-img>
									</div>
									<div class="chat-item-b-r">
										<div class="chat-item-b-t">
											<span>{{list.nick.split('_')[0]}}</span>
										</div>
										<div class="chat-item-b-b">
											<span>{{list.payload.text}}</span>
										</div>
									</div>
								</div>
							</div>
						</template>
					</template>
				</div>
			</div>
		</div>
		<div class="chat-btn">
			<div class="chat-btn-t">
				<bit-input class="chat-input" v-model="msgInput" auto-grow placeholder="请输入..."></bit-input>
				<v-btn class="bit-button chat-button" dark color="#FF9652" @click="sendMsg">发送</v-btn>
			</div>
			<div class="chat-btn-b"></div>
		</div>
	</div>
</template>

<script>
	export default {
		name:'bitIm-chat',
		data(){
			return {
				grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
				msgInput:"",
				name:'',
				groupID:'',
				conversationID:'',
				messageList:[],
			}
		},
		async activated() {
			this.name = decodeURIComponent(this.$route.query.name);
			this.groupID = this.$route.query.groupID;
			this.conversationID = this.$route.query.conversationID;
			await this.getMessageList();
			this.$bitEventBus.$on('onMessageReceivedEmit',async message=>{
				console.log('onMessageReceivedEmit',message)
				await this.chatScrollToBottom(message);
			});
		},
		async beforeRouteLeave(to, from, next) {
			await this.$bitEventBus.$off('onMessageReceivedEmit');
		  next();
		},
		methods:{
			//获取消息列表
			async getMessageList(nextReqMessageID){
				await this.$loading.show();
				await this.$bit.chatIm.chat.getMessageList({conversationID:this.conversationID}).then(async list=>{
					console.log(list)
					this.messageList = list.data.messageList;
					this.chatScrollToBottom()
				})
			},
			//发送消息
			async sendMsg(){
				let message = this.$bit.chatIm.chat.createTextMessage({
				  to: this.groupID,
				  conversationType: this.$bit.chatIm.tencentCloudChat.TYPES.CONV_GROUP,
				  payload: {
				    text: this.msgInput
				  }
				});
				this.msgInput = '';
				this.$bit.chatIm.chat.sendMessage(message).then(async res=>{
				  console.log('发送成功:',res);
					
					this.chatScrollToBottom(res.data.message)
				}).catch(err=> {
				  console.warn('发送失败:', err);
				});
			},
			//界面滚动
			chatScrollToBottom(message){
				if(message){
					this.messageList.push(message);
				}
				let timer = setTimeout(async ()=>{
					clearTimeout(timer);
					this.$refs.chatScrollRef.scrollTop = this.$refs.chatScrollRef.scrollHeight;
					await this.$loading.hide();
				},350)
			},
		}
	}
</script>

<style lang="scss" scoped>
	.chat-container{
		box-sizing: border-box;
		width: 100%;
		height: 100%;
		overflow: hidden;
		display: flex;
		justify-content: center;
		align-items: center;
		flex-direction: column;
		flex-wrap: nowrap;
		.chat-title{
			padding: 0 20px;
			width: 100%;
			height: 40px;
			background-color: #fff;
			display: flex;
			justify-content: flex-start;
			align-items: center;
			box-sizing: border-box;
			border-bottom: 1px solid #eee;
		}
		.chat-content{
			width: 100%;
			flex: 1;
			overflow: hidden;
			background-color: #eee;
			.chat-scroll{
				width: 100%;
				height: 100%;
				padding:0 10px;
				overflow: hidden;
				overflow-y: scroll;
				.list-chat{
					width: 100%;
					position: relative;
					overflow: hidden;
					.chat-item{
						display: flex;
						justify-content: center;
						align-items: center;
						flex-direction: column;
						margin: 10px 0 25px;
						.chat-item-t{
							width: 100%;
							overflow: hidden;
							display: flex;
							justify-content: center;
							align-items: center;
							font-size: 13px;
							color: #999;
							margin-bottom: 5px;
						}
						.chat-item-b{
							width: 100%;
							overflow: hidden;
							display: flex;
							align-items: flex-start;
							flex-wrap: nowrap;
							.chat-item-b-t{
								font-size: 15px;
								color: #999;
								margin-bottom: 10px;
								line-height: 16px;
							}
						}
						&.chat-item-left{
							.chat-item-b{
								justify-content: flex-start;
								.chat-item-b-l{
									width: 40px;
									height: 40px;
									background-color: #fff;
									border-radius: 10px;
									padding: 5px;
									margin-right: 10px;
								}
								.chat-item-b-r{
									display: flex;
									justify-content: flex-start;
									align-items: flex-start;
									flex-direction: column;
									padding-right: 40px;									
								}
								.chat-item-b-b{
									flex: 1;
									background-color: #fff;
									padding: 10px;
									border-radius: 5px;
									word-break: break-all;
									line-height: 20px;
									letter-spacing: 1px;
									position: relative;
									margin-left: 5px;
									border-top-left-radius: 0;
									&::before{
										content: "";
										position: absolute;
										top: 0px;
										left: -10px;
										width: 0;
										height: 0;
										border-bottom: solid transparent 20px;
										border-right: solid #fff 10px;
									}
								}
							}
						}
						&.chat-item-right{
							.chat-item-b{
								justify-content: flex-end;
								.chat-item-b-l{
									display: flex;
									justify-content: flex-start;
									align-items: flex-end;
									flex-direction: column;
									padding-left: 40px;
								}
								.chat-item-b-r{
									width: 40px;
									height: 40px;
									background-color: #fff;
									border-radius: 10px;
									padding: 5px;
									margin-left: 10px;
								}
								.chat-item-b-b{
									flex: 1;
									background-color: #fff;
									padding: 10px;
									border-radius: 5px;
									word-break: break-all;
									line-height: 20px;
									letter-spacing: 1px;
									position: relative;
									margin-right: 5px;
									border-top-right-radius: 0;
									&::after{
										content: "";
										position: absolute;
										top: 0px;
										right: -10px;
										width: 0;
										height: 0;
										border-bottom: solid transparent 20px;
										border-left: solid #fff 10px;
									}
								}
							}
						}
					}
				}
			}
		}
		.chat-btn{
			width: 100%;
			min-height: 64px;
			display: flex;
			justify-content: center;
			align-items: center;
			flex-direction: column;
			padding: 10px 16px;
			background-color: #eee;
			.chat-btn-t{
				width: 100%;
				min-height: 44px;
				display: flex;
				justify-content: space-between;
				align-items: flex-end;
				.chat-input{
					flex: 1;
					background-color: #fff;
					margin: 0 !important;
					border-radius: 15px;
					padding: 0 10px;
				}
				.chat-button{
					min-width: 75px !important;
					height: 44px !important;
					font-size: 15px !important;
					letter-spacing: 2px !important;
					margin: 0;
					margin-left: 10px;
				}
			}
		}
	}
</style>