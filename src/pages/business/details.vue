<template>
	<div class="page-details" ref="pageDetails">
		<notice ref="notice" text="温馨提示:提交管理部门审核后,购房人再交款"></notice>
		<div style="width: 100%;height: 21px;"></div>
		<div >
			123
		</div>
	</div>
</template>
<script>
import notice from '@/components/notice/notice.vue';
export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {notice},
	data() {
		return {
			
		};
	},
	async activated() {
		
	},
	async beforeRouteLeave(to, from, next) {
		
	},
	watch:{
		
	},
	methods: {
		
	}
};
</script>
<style lang="scss" src="./details.scss" scoped></style>
