<template>
  <div class="chat-container">
		<div class="chat-content">
			<div class="chat-scroll">
				<div class="list-chat">
					<div class="chat-item chat-item-left">
						<div class="chat-item-t">
							<span>2024-01-02 22:28</span>
						</div>
						<div class="chat-item-b">
							<div class="chat-item-b-l">
								<v-img src="@/assets/avtar.png"></v-img>
							</div>
							<div class="chat-item-b-r">
								<div class="chat-item-b-t">
									<span>人工客服01号</span>
								</div>
								<div class="chat-item-b-b">
									<span>这个问题怎么解决这题怎么解决这个问题怎么解决这题怎么解决这个问题怎么解决这题怎么解决这个问题怎么解决这题怎么解决</span>
								</div>
							</div>
						</div>
					</div>
					<div class="chat-item chat-item-right">
						<div class="chat-item-t">
							<span>2024-01-02 22:28</span>
						</div>
						<div class="chat-item-b">
							<div class="chat-item-b-l">
								<div class="chat-item-b-t">
									<span>人工客服01号</span>
								</div>
								<div class="chat-item-b-b">
									<span>这个问题怎么</span>
								</div>
							</div>
							<div class="chat-item-b-r">
								<v-img src="@/assets/avtar.png"></v-img>
							</div>	
						</div>
					</div>
					<div class="chat-item chat-item-left">
						<div class="chat-item-t">
							<span>2024-01-02 22:28</span>
						</div>
						<div class="chat-item-b">
							<div class="chat-item-b-l">
								<v-img src="@/assets/avtar.png"></v-img>
							</div>
							<div class="chat-item-b-r">
								<div class="chat-item-b-t">
									<span>人工客服01号</span>
								</div>
								<div class="chat-item-b-b">
									<span>这个问题怎么么</span>
								</div>
							</div>
						</div>
					</div>
					<div class="chat-item chat-item-left">
						<div class="chat-item-t">
							<span>2024-01-02 22:28</span>
						</div>
						<div class="chat-item-b">
							<div class="chat-item-b-l">
								<v-img src="@/assets/avtar.png"></v-img>
							</div>
							<div class="chat-item-b-r">
								<div class="chat-item-b-t">
									<span>人工客服01号</span>
								</div>
								<div class="chat-item-b-b">
									<span>这个问题怎么解决这题怎么解决这个问题怎么解决这题怎么解决这个问题怎么解决这题怎么解决这个问题怎么解决这题怎么解决</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="chat-btn">
			<div class="chat-btn-t">
				<bit-input class="chat-input" v-model="msgInput" auto-grow placeholder="请输入..."></bit-input>
				<v-btn class="bit-button chat-button" dark color="#FF9652" >发送</v-btn>
			</div>
			<div class="chat-btn-b"></div>
		</div>
	</div>
</template>

<script>
	export default {
		data(){
			return {
				msgInput:"",
			}
		},
		methods:{
			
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
							font-size: 14px;
							color: #999;
							margin-bottom: 10px;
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