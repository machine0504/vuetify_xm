<template>
    <div class="external-devices">
			<v-dialog v-model="peripheralDialog" persistent max-width="800">
				<template v-slot:activator="{ on, attrs }">
					<span v-bind="attrs" v-on="on" class="logo" title="外设"><v-icon style="font-size: 35px;">mdi-devices</v-icon></span>
				</template>
				<v-card style="position: relative;">
					<div class="connect-loading" v-if="connectLoadingShow">
						<v-card color="primary" dark width="30%">
							<v-card-text>
								<span style="display: flex;justify-content: center;align-items: center;">连接中...</span>
								<v-progress-linear
									indeterminate
									color="white"
									class="mt-2"
								></v-progress-linear>
							</v-card-text>
						</v-card>
					</div>	
					<v-card-actions class="pl-5">
						<span style="color: #00C853;">已连接</span>
						<span style="color:#888888 ;">未连接</span>
						<span style="color:#D50000 ;">已断开</span>
						<v-spacer></v-spacer>
						<v-btn title="最小化" small depressed text color="grey" @click="closeFn"><v-icon style="font-size: 30px;">mdi-window-minimize</v-icon></v-btn>
					</v-card-actions>
					<v-card-text>
						<div class="connect-div">
							<div style="width: 100%;margin-right: 30px;">
								<bit-input auto-grow label="联机编号" v-model="deviceNo"></bit-input>
							</div>
							<v-btn class="connect-btn mb-1 ml-2 mt-1" large color="primary" @click = "connectFn">连接</v-btn>
						</div>
					</v-card-text>	
				</v-card>
			</v-dialog>
    </div>
</template>
<script>
export default {
	name:'externalDevices',
  props:{
		
	},
	data(){
	    return{
				peripheralDialog:false,
				connectLoadingShow:false,
				deviceNo:''
	    }
	},
	mounted() {
		
	},
	destroyed() {
		
	},
	methods:{
		//连接设备
		connectFn(){
			this.connectLoadingShow = true;
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				this.connectLoadingShow = false;
			},3000)
		},
		//打开
		openFn(){
			this.peripheralDialog = true;
		},
		//关闭
		closeFn(){
			this.peripheralDialog = false;
		}
		
	}
	
}
</script>
<style lang="scss" scoped>
	.external-devices{
		position: fixed;
		left:0;
		bottom: 100px;
		z-index: 4;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}
	.external-devices .logo{
		display: flex;
		justify-content: center;
		align-items: center;
		background-color:#ffa85b;
		color: #fff;
		width: 50px;
		height: 50px;
		border-radius: 2px;
		overflow: hidden;
		opacity: .65;
		position: relative;
		cursor: pointer;
		margin-top: 1px;
	}
	.external-devices .logo:hover{
		background-color: #ff9957;
	}
	.external-devices .logo>i{
		color: #fff;
		font-size: 35px;
	}
	.connect-loading{
		display: flex;
		justify-content: center;
		align-items: center;
		position: absolute;
		width: 100%;
		height: 100%;
		z-index: 1;
		background: rgba(0,0,0,.2);
	}
	.connect-div{
		display: flex;
		flex-wrap: nowrap;
		justify-content: center;
		align-items: center;
		width: 100%;
	}
</style>
