<template>
  <div class="div-idcard-reard-tl">
		<object id="CertCtl" type="application/cert-reader" height="0" width="0"></object>
		<v-btn v-if="!small" class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="idCardReadFn">
			<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-card-account-details-outline</v-icon>
			读卡1
		</v-btn>
		<v-btn v-if="small" title="读卡" class="tool-btn" depressed color="primary" @click="cardOCR(gr)">读卡</v-btn>
	</div>
</template>
<script>
export default {
	name:'idCardReadTl',
  data() {
    return {};
  },
  props: {
		small:{
			type:Boolean,
			default:false
		}
	},
	created() {
		
	},
	mounted() {
		//this.statusFn();
	},
  methods: {
		//获取status
		async statusFn(callback){
			if(window.CertCtl&&window.CertCtl.getStatus){
				var ret = eval('(' +window.CertCtl.getStatus()+ ')');
				if(ret.resultFlag==0){
					if(callback){
						callback();
					}
				}else{
					await this.$message.warning('设备连接失败!');
				}
			}else{
				await this.$message.warning('无法连接设备!');
			}
		},
		//建立连接
		async connectFn(callback){
			if(window.CertCtl&&window.CertCtl.connect){
				var ret = eval('(' +window.CertCtl.connect()+ ')');
				if(ret.resultFlag==0){
					if(callback){callback()}
				}else{
					alert(ret.errorMsg);
				}
			}else{
				await this.$message.warning('设备连接失败!');
			}
		},
		//关闭连接
		async disconnectFn(){
			if(window.CertCtl&&window.CertCtl.disconnect){
				var ret = eval('(' +window.CertCtl.disconnect()+ ')');
			}else{
				await this.$message.warning('设备连接失败!');
			}
		},
		//读取身份证
		async idCardReadFn(){
			await this.statusFn(async()=>{
				if(window.CertCtl&&window.CertCtl.readCert){
					await this.connectFn(async ()=>{
						var ret = eval('(' +window.CertCtl.readCert()+ ')');
						if(ret.resultFlag==0){
							console.log('身份证读取成功:',ret.resultContent.partyName);
							this.$emit('read',ret.resultContent)
						}else{
							await this.$message.error(ret.errorMsg);
						}
						await this.disconnectFn();
					});
					
				}else{
					await this.$message.warning('设备连接失败!');
				}
			})
		}
  }
};
</script>
<style lang="scss" scoped>
	.div-capture-device-tl{
		position: fixed;
		top: 60px;
		right: 16px;
		width: 490px;
		height: 560px;
		z-index: 90;
		background-color: #dbdbdb;
		border-radius: 2px;
	}
</style>