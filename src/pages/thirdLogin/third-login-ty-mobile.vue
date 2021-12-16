<template>
	<span>跳转登录中...</span>
</template>
<script>
export default {
	components: {},
	data() {
		return {
		};
	},
	async created() {
		await this.tyMobileLogin();
	},
	methods: {
		//太原
		tyMobileLogin(){
			if(window.baseConfig&&window.baseConfig.lb.indexOf('测试')!=-1){
				window.location.href = 'https://new3.icity24.cn/icity/auth2.0/authorize?app_id=a6272be0-1281-4f5c-8160-67a875e9a40f&redirect_uri=http%3A%2F%2F221.204.12.123%3A30002%2Fii-ui%2Flogin%2Fsxty%2Ficity&scope=base_info,auth_user&state=%27%27#/?VNK=4d23ca81';
			}else{
				window.location.href = 'https://new3.icity24.cn/icity/auth2.0/authorize?app_id=a6272be0-1281-4f5c-8160-67a875e9a40f&redirect_uri=http%3A%2F%2F221.204.12.123%3A30003%2Fii-ui%2Flogin%2Fsxty%2Ficity&scope=base_info,auth_user&state=%27%27#/?VNK=4d23ca81';
			}
		}
		
	}
};
</script>
<style lang="scss" scoped></style>
