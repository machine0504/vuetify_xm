<template>
  <div class="list-container">
		<div class="list-content">
			<div class="list-items">
				<template v-for="(item,index) in listData">
					<div class="list-item" :key="'item_'+index" @click="clickItem(item)">
						<div class="list-item-l">
							<v-img src="@/assets/avtar.png"></v-img>
						</div>
						<div class="list-item-r">
							<div class="list-item-r-t">
								<template v-if="$bit.chatIm.kfUserIdList.indexOf(grInfo.im_UserID)!=-1">
									<span class="l">{{item.groupProfile.name.split('_')[0]==='znkf'?`${item.groupProfile.name.split('_')[1]}的咨询`:item.groupProfile.name.split('_')[0]}}</span>
								</template>
								<template v-else>
									<span class="l">{{item.groupProfile.name.split('_')[0]==='znkf'?'人工咨询':item.groupProfile.name.split('_')[0]}}</span>
								</template>
								<span class="r">{{$bit.bitDateFormat(+`${item.lastMessage.lastTime}000`)}}</span>
							</div>
							<div class="list-item-r-b">
								<span>{{item.lastMessage.nick.split('_')[0]}}: </span>
								<span>{{item.lastMessage.messageForShow}}</span>
							</div>
						</div>
					</div>
					<v-divider :key="'divider_'+index" v-if="index!=listData.length-1"></v-divider>
				</template>
			</div>
		</div>
	</div>
</template>

<script>
	export default {
		name:'bitIm-list',
		data(){
			return {
				listData:[],
				grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			}
		},
		async activated() {
			await this.$loading.show();
			await this.getConversationList();
			this.$bitEventBus.$on('oConversationListUpdatedEmit',async ()=>{
				console.log('oConversationListUpdatedEmit')
				await this.getConversationList();
			});
		},
		async beforeRouteLeave(to, from, next) {
		  await this.$bitEventBus.$off('oConversationListUpdatedEmit');
		  next();
		},
		methods:{
			//获取会话列表
			async getConversationList(){
				await this.$bit.chatIm.chat.getConversationList({type: this.$bit.chatIm.tencentCloudChat.TYPES.CONV_GROUP}).then(async list=>{
					this.listData = list.data.conversationList;
					console.log(this.listData)
					await this.$loading.hide();
				})
			},
			//点击会话
			clickItem(item){
				this.$bit.router.push('/bitim/chat',{conversationID:item.conversationID,groupID:item.groupProfile.groupID,name:encodeURIComponent(item.groupProfile.name)})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.list-container{
		box-sizing: border-box;
		width: 100%;
		margin-bottom: 16px;
		.list-content{
			width: 100%;
			height: 100%;
			padding: 0 16px;
			.list-items{
				.list-item{
					display: flex;
					justify-content: flex-start;
					align-items: center;
					margin: 16px 0;
					cursor: pointer;
					.list-item-l{
						width: 50px;
						min-width: 50px;
						height: 50px;
						border-radius: 50%;
						overflow: hidden;
						margin-right: 16px;
					}
					.list-item-r{
						flex: 1;
						overflow: hidden;
						.list-item-r-t{
							font-size: 16px;
							font-weight: 500;
							display: flex;
							justify-content: space-between;
							align-items: center;
							overflow: hidden;
							margin-bottom: 5px;
							.l{
								flex: 1;
								white-space: nowrap;
								overflow: hidden;
								text-overflow: ellipsis;
								padding-right: 10px;
							}
							.r{
								color: #999;
								font-size: 14px;
								letter-spacing: -0.5px;
							}
						}
						.list-item-r-b{
							padding-right: 10px;
							font-size: 14px;
							white-space: nowrap;
							overflow: hidden;
							text-overflow: ellipsis;
							color: #999;
							height: 21px;
						}
					}
				}
			}
		}
	}
</style>