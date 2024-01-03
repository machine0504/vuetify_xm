<template>
  <div class="list-container">
		<div class="list-content">
			<div class="list-items">
				<template v-for="(item,index) in listData">
					<div class="list-item" :key="'item_'+index">
						<div class="list-item-l">
							<v-img src="@/assets/avtar.png"></v-img>
						</div>
						<div class="list-item-r">
							<div class="list-item-r-t">
								<span class="l">人工客服</span>
								<span class="r">2024-01-02 22:28</span>
							</div>
							<div class="list-item-r-b">
								这个问题怎么解决这题怎么解决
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
		data(){
			return {
				listData:[{},{}]
			}
		},
		methods:{
			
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
						width: 40px;
						min-width: 40px;
						height: 40px;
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
						}
					}
				}
			}
		}
	}
</style>