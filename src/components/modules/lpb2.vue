<template>
	<div class="lpb-container">
		<VueEasytable></VueEasytable>
	</div>
</template>
<script>
	//easytable
	// 引入样式
	import "vue-easytable/libs/theme-default/index.css";
	// 引入组件库
	import VueEasytable from "vue-easytable";
export default {
	components: {VueEasytable},
	props: {
		
	},
	data() {
		return {
			versionType:window.baseConfig.versionType,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
		};
	},
	async mounted() {
		
	}	
};
</script>
<style lang="scss" scoped>

</style>
