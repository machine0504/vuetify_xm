<template>
  <div class="div-idcard-reard-tl">
		<object id="CertCtl" type="application/cert-reader" height="0" width="0"></object>
		<v-btn  v-if="isSupport&&btnType+''=='0'" title="读取身份证" class="search-btn mb-2 ml-2" large color="primary" @click="idCardReadFn"><v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-smart-card-reader-outline</v-icon>读取身份证</v-btn>
		<v-btn  v-if="isSupport&&btnType+''=='1'" title="读取身份证" class="add-btn" depressed text color="primary" @click="idCardReadFn"><v-icon size="32">mdi-smart-card-reader</v-icon></v-btn>
	</div>
</template>
<script>
export default {
	name:'idCardReadTl',
  data() {
    return {
			isSupport:false
    };
  },
  props: {
    btnType:{
			type:String||Number,
			default:'0'
		}
  },
	created() {
		
	},
	mounted() {
		this.statusFn();
	},
  methods: {
		//获取status
		statusFn(){
			if(window.CertCtl&&window.CertCtl.getStatus){
				var ret = eval('(' +window.CertCtl.getStatus()+ ')');
				if(ret.resultFlag==0&&this.$bit.deviceType=='PC'){
					this.isSupport = true;
				}else{
					this.isSupport = false;
				}
			}else{
				this.isSupport = false;
			}
		},
		//建立连接
		connectFn(callback){
			if(window.CertCtl&&window.CertCtl.connect){
				var ret = eval('(' +window.CertCtl.connect()+ ')');
				if(ret.resultFlag==0){
					if(callback){callback()}
				}else{
					alert(ret.errorMsg);
				}
			}else{
				alert('CertCtl.connect不存在!')
			}
		},
		//关闭连接
		disconnectFn(){
			if(window.CertCtl&&window.CertCtl.disconnect){
				var ret = eval('(' +window.CertCtl.disconnect()+ ')');
			}else{
				alert('CertCtl.disconnect不存在!')
			}
		},
		//读取身份证
		idCardReadFn(){
			if(window.CertCtl&&window.CertCtl.readCert){
				this.connectFn(()=>{
					var ret = eval('(' +window.CertCtl.readCert()+ ')');
					if(ret.resultFlag==0){
						console.log('身份证读取成功:',ret.resultContent.partyName);
						this.$emit('read',ret.resultContent)
					}else{
						alert(ret.errorMsg);
					}
					this.disconnectFn();
				});
				
			}else{
				alert('CertCtl.readCert不存在!')
			}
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